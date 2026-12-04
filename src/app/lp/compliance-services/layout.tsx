import type { Viewport } from "next";
import { complianceServicesJsonLdHtml } from "@/lib/seo/complianceServicesSchema";

export const viewport: Viewport = {
  themeColor: "#0A1633",
};

export default function ComplianceServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: complianceServicesJsonLdHtml() }}
      />
      {children}
    </>
  );
}
