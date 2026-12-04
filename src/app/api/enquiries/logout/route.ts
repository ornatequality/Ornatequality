import { NextResponse } from "next/server";
import { clearLeadsCookieHeader } from "@/lib/leads-session";

export const runtime = "nodejs";

export async function POST() {
  const response = NextResponse.json({ ok: true });
  response.headers.set("Set-Cookie", clearLeadsCookieHeader());
  return response;
}
