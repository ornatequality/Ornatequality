import { NextResponse } from "next/server";
import { getLeadsPagePassword, leadsPasswordMatches } from "@/lib/leads-auth";
import { leadsCookieHeader, signLeadsSession } from "@/lib/leads-session";

export const runtime = "nodejs";

const attempts = new Map<string, { count: number; resetAt: number }>();

function clientIp(request: Request) {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  );
}

function rateLimited(ip: string) {
  const now = Date.now();
  const rec = attempts.get(ip);
  if (!rec || rec.resetAt < now) {
    attempts.set(ip, { count: 1, resetAt: now + 15 * 60 * 1000 });
    return false;
  }
  rec.count += 1;
  return rec.count > 8;
}

export async function POST(request: Request) {
  const ip = clientIp(request);
  if (rateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many login attempts. Try again in 15 minutes." },
      { status: 429 }
    );
  }

  if (!getLeadsPagePassword()) {
    return NextResponse.json(
      { error: "Leads page password is not configured." },
      { status: 503 }
    );
  }

  try {
    const body = await request.json();
    const password = String(body?.password || "").trim();

    if (!password || !leadsPasswordMatches(password)) {
      return NextResponse.json({ error: "Invalid password." }, { status: 401 });
    }

    const token = await signLeadsSession();
    const response = NextResponse.json({ ok: true });
    response.headers.set("Set-Cookie", leadsCookieHeader(token));
    return response;
  } catch (error) {
    console.error("Enquiries login error:", error);
    return NextResponse.json({ error: "Unable to sign in." }, { status: 500 });
  }
}
