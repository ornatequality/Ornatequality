import type { Viewport } from "next";
import { eprLpJsonLdHtml } from "@/lib/seo/eprLpSchema";

export const viewport: Viewport = {
  themeColor: "#0A1633",
};

export default function EprRegistrationLpLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: eprLpJsonLdHtml() }}
      />
      {children}
    </>
  );
}
