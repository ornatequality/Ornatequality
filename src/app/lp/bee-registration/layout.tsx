import type { Viewport } from "next";
import { beeLpJsonLdHtml } from "@/lib/seo/beeLpSchema";

export const viewport: Viewport = {
  themeColor: "#0A1633",
};

export default function BeeRegistrationLpLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: beeLpJsonLdHtml() }}
      />
      {children}
    </>
  );
}
