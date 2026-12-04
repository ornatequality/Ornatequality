import { createHash, timingSafeEqual } from "crypto";
import { NextResponse } from "next/server";
import { readLeadsCookieFromHeader, verifyLeadsSession } from "@/lib/leads-session";

function digest(value: string) {
  return createHash("sha256").update(value, "utf8").digest();
}

export function getLeadsPagePassword() {
  return (process.env.LEADS_PAGE_PASSWORD || "").trim();
}

export function leadsPasswordMatches(input: string) {
  const expected = getLeadsPagePassword();
  if (!expected) return false;
  return timingSafeEqual(digest(input), digest(expected));
}

export async function requireLeadsAccess(request: Request) {
  const token = readLeadsCookieFromHeader(request.headers.get("cookie"));
  const session = await verifyLeadsSession(token);
  if (!session) {
    return {
      session: null,
      error: NextResponse.json({ error: "Unauthorized" }, { status: 401 }),
    };
  }
  return { session, error: null };
}
