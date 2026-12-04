import { NextResponse } from "next/server";
import { requireLeadsAccess } from "@/lib/leads-auth";
import { leadsForExcel, listFormSubmissions } from "@/lib/leads";
import { buildLeadsSpreadsheetXml, leadsExcelFilename } from "@/lib/leads-excel";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const { error } = await requireLeadsAccess(request);
  if (error) return error;

  try {
    const leads = await listFormSubmissions();
    const xml = buildLeadsSpreadsheetXml(leadsForExcel(leads));
    const filename = leadsExcelFilename();

    return new NextResponse(xml, {
      status: 200,
      headers: {
        "Content-Type": "application/vnd.ms-excel; charset=utf-8",
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    console.error("Enquiries export error:", err);
    return NextResponse.json({ error: "Could not export Excel." }, { status: 500 });
  }
}
