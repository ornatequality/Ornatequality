import type { Viewport } from "next";
import { bisLpJsonLdHtml } from "@/lib/seo/bisLpSchema";

export const viewport: Viewport = {
  themeColor: "#0A1633",
};

export default function BisCertificationLpLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: bisLpJsonLdHtml() }}
      />
      {children}
    </>
  );
}
