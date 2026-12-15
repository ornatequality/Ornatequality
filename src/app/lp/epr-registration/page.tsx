import type { Metadata } from "next";
import AdsHero from "@/app/ads/sections/AdsHero";
import AdsEnquireCard from "@/app/ads/sections/AdsEnquireCard";
import AdsBrandMarquee from "@/app/ads/sections/AdsBrandMarquee";
import AdsEprOverview from "@/app/ads/sections/AdsEprOverview";
import AdsProcess from "@/app/ads/sections/AdsProcess";
import AdsIndustries from "@/app/ads/sections/AdsIndustries";
import AdsInsideOrnate from "@/app/ads/sections/AdsInsideOrnate";
import AdsCallMe from "@/app/ads/sections/AdsCallMe";
import AdsFaq from "@/app/ads/sections/AdsFaq";
import { FAQ_ITEMS } from "@/app/services/epr-registration/data/eprContent";
import styles from "@/styles/ads.module.css";

const CANONICAL = "https://ornatequality.com/lp/epr-registration";
const TITLE = "EPR Registration: Plastic, E-Waste & Battery | Ornate";
const DESCRIPTION =
  "CPCB EPR registration for plastic packaging, e-waste and battery producers, importers and brand owners: documents, portal filing and annual returns.";
const OG_IMAGE = "https://ornatequality.com/images/og-compliance-1200x630.jpg";
const OG_IMAGE_ALT = "Ornate Quality Services compliance team, Noida";

const EPR_PILLS = ["E-Waste", "Plastic packaging", "Battery", "Tyre", "Used oil", "PIBO"] as const;

const EPR_CHECKS = [
  "Applicability review before you file — we confirm the waste stream and your role",
  "Documents, CPCB portal filing and query replies handled by one team",
  "Support after approval: annual returns, targets and renewals",
] as const;

const EPR_STEPS = [
  {
    no: 1,
    title: "Applicability review",
    desc: "We confirm which waste streams apply and whether you are a producer, importer or brand owner.",
  },
  {
    no: 2,
    title: "Documents",
    desc: "We issue a checklist, collect your records and prepare the file for the CPCB portal.",
  },
  {
    no: 3,
    title: "Portal filing",
    desc: "Account setup, form completion and document upload on the CPCB EPR portal.",
  },
  {
    no: 4,
    title: "Query handling",
    desc: "If CPCB raises observations, we draft and file the reply within the window.",
  },
  {
    no: 5,
    title: "Certificate and after-care",
    desc: "You get the EPR certificate, registration number, and a plan for returns and targets.",
  },
] as const;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  robots: {
    index: false,
    follow: true,
    googleBot: {
      index: false,
      follow: true,
    },
  },
  keywords: [],
  icons: {
    icon: [{ url: "/favicon.ico", sizes: "any" }],
    apple: "/apple-touch-icon.png",
    shortcut: "/favicon.ico",
  },
  alternates: {
    canonical: CANONICAL,
    languages: {
      "en-IN": CANONICAL,
      "x-default": CANONICAL,
    },
  },
  openGraph: {
    type: "website",
    siteName: "Ornate Quality Services",
    locale: "en_IN",
    title: TITLE,
    description: DESCRIPTION,
    url: CANONICAL,
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: OG_IMAGE_ALT,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
};

export default function EprRegistrationLpPage() {
  return (
    <div className={styles.page}>
      <AdsHero
        taglineCount="5"
        tagline="waste streams under CPCB EPR"
        headline="EPR Registration in India for Producers, Importers and Brand Owners"
        leadBefore="Get your "
        leadAccent="EPR registration"
        leadAfter=" filed with CPCB, end to end."
        subheadline="If you make, import or brand electronics, plastic packaging, batteries, tyres or oil products, Indian law makes you responsible for that waste. We handle the CPCB EPR file from documents to certificate."
        pills={EPR_PILLS}
        checks={EPR_CHECKS}
        ctaLabel="Get an EPR Quote"
        ariaLabel="EPR registration consultation"
        form={
          <AdsEnquireCard
            lead="Share your details. Our team will confirm the right EPR registration for your product."
            source="lp-epr-registration"
            serviceLabel="Waste stream"
            serviceOptions={[
              "Not sure",
              "E-Waste",
              "Plastic packaging",
              "Battery",
              "Tyre",
              "Used oil",
            ]}
            successText="Thank you. We will confirm the right EPR registration for your product and share a roadmap shortly."
            analyticsPageType="lp_epr"
          />
        }
      />
      <AdsBrandMarquee />
      <AdsEprOverview />
      <AdsProcess
        title={
          <>
            How we complete your <em>EPR registration</em>
          </>
        }
        steps={EPR_STEPS}
      />
      <AdsIndustries />
      <AdsInsideOrnate />
      <AdsCallMe />
      <AdsFaq
        title={
          <>
            EPR registration <em>questions</em>
          </>
        }
        items={FAQ_ITEMS.slice(0, 8)}
      />
    </div>
  );
}
