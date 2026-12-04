import { NextResponse } from "next/server";
import { requireLeadsAccess } from "@/lib/leads-auth";
import { listFormSubmissions } from "@/lib/leads";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const { error } = await requireLeadsAccess(request);
  if (error) return error;

  try {
    const leads = await listFormSubmissions();
    return NextResponse.json({ leads });
  } catch (err) {
    console.error("Enquiries list error:", err);
    const message =
      err instanceof Error && err.message.includes("MONGODB_URI")
        ? "MongoDB URI missing or invalid in .env. Paste the real Atlas connection string."
        : "Could not load enquiries from MongoDB. Check MONGODB_URI in .env.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
