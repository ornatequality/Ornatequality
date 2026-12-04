export type LeadRow = {
  createdAt?: Date | string;
  formType?: string;
  source?: string;
  service?: string;
  name?: string;
  email?: string;
  phone?: string;
  city?: string;
  message?: string;
};

const IST = "Asia/Kolkata";

function asDate(value: Date | string | undefined) {
  if (!value) return null;
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return date;
}

function formatIstDate(value: Date | string | undefined) {
  const date = asDate(value);
  if (!date) return "";
  return date.toLocaleDateString("en-IN", {
    timeZone: IST,
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

function formatIstTime(value: Date | string | undefined) {
  const date = asDate(value);
  if (!date) return "";
  return date.toLocaleTimeString("en-IN", {
    timeZone: IST,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });
}

function xmlEscape(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function cell(value: string) {
  return `<Cell><Data ss:Type="String">${xmlEscape(value)}</Data></Cell>`;
}

function row(values: string[]) {
  return `<Row>${values.map(cell).join("")}</Row>`;
}

export function buildLeadsSpreadsheetXml(leads: LeadRow[]) {
  const header = row([
    "Date (IST)",
    "Time (IST)",
    "Form Type",
    "Source",
    "Service",
    "Name",
    "Email",
    "Phone",
    "City",
    "Message",
  ]);

  const body = leads
    .map((lead) =>
      row([
        formatIstDate(lead.createdAt),
        formatIstTime(lead.createdAt),
        lead.formType || "",
        lead.source || "",
        lead.service || "",
        lead.name || "",
        lead.email || "",
        lead.phone || "",
        lead.city || "",
        lead.message || "",
      ])
    )
    .join("");

  return `<?xml version="1.0" encoding="UTF-8"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
 xmlns:o="urn:schemas-microsoft-com:office:office"
 xmlns:x="urn:schemas-microsoft-com:office:excel"
 xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
  <Worksheet ss:Name="Leads">
    <Table>${header}${body}</Table>
  </Worksheet>
</Workbook>`;
}

export function leadsExcelFilename(date = new Date()) {
  const stamp = date.toISOString().slice(0, 10);
  return `ornate-leads-${stamp}.xls`;
}
