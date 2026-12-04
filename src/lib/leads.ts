import connectDB from "@/lib/mongodb";
import FormSubmission from "@/models/FormSubmission";
import type { LeadRow } from "@/lib/leads-excel";

export type LeadListItem = {
  _id: string;
  formType: string;
  source: string;
  service: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  message: string;
  createdAt: string;
};

function asLead(doc: {
  _id: unknown;
  formType?: string;
  source?: string;
  service?: string;
  name?: string;
  email?: string;
  phone?: string;
  city?: string;
  message?: string;
  createdAt?: Date;
}): LeadListItem {
  return {
    _id: String(doc._id),
    formType: doc.formType || "",
    source: doc.source || "",
    service: doc.service || "",
    name: doc.name || "",
    email: doc.email || "",
    phone: doc.phone || "",
    city: doc.city || "",
    message: doc.message || "",
    createdAt: doc.createdAt ? new Date(doc.createdAt).toISOString() : "",
  };
}

export async function listFormSubmissions(): Promise<LeadListItem[]> {
  await connectDB();
  const docs = await FormSubmission.find().sort({ createdAt: -1 }).lean();
  return docs.map(asLead);
}

export function leadsForExcel(leads: LeadListItem[]): LeadRow[] {
  return leads.map((lead) => ({
    createdAt: lead.createdAt,
    formType: lead.formType,
    source: lead.source,
    service: lead.service,
    name: lead.name,
    email: lead.email,
    phone: lead.phone,
    city: lead.city,
    message: lead.message,
  }));
}
