import type { Metadata } from "next";
import AdsHero from "@/app/ads/sections/AdsHero";
import AdsEnquireCard from "@/app/ads/sections/AdsEnquireCard";
import AdsBrandMarquee from "@/app/ads/sections/AdsBrandMarquee";
import AdsBeeOverview from "@/app/ads/sections/AdsBeeOverview";
import AdsProcess from "@/app/ads/sections/AdsProcess";
import AdsIndustries from "@/app/ads/sections/AdsIndustries";
import AdsInsideOrnate from "@/app/ads/sections/AdsInsideOrnate";
import AdsCallMe from "@/app/ads/sections/AdsCallMe";
import AdsFaq from "@/app/ads/sections/AdsFaq";
import { FAQ_ITEMS } from "@/app/services/bee-certification/data/beeContent";
import styles from "@/styles/ads.module.css";

const CANONICAL = "https://ornatequality.com/lp/bee-registration";
const TITLE = "BEE Star Rating Registration for Appliances | Ornate Quality";
const DESCRIPTION =
  "BEE star label registration for ACs, refrigerators, fans, LEDs and more: product testing, documents and portal filing for manufacturers and importers.";
const OG_IMAGE = "https://ornatequality.com/images/og-compliance-1200x630.jpg";
const OG_IMAGE_ALT = "Ornate Quality Services compliance team, Noida";

const BEE_PILLS = ["ACs", "Refrigerators", "LED lamps", "Ceiling fans", "Transformers", "Star label"] as const;

const BEE_CHECKS = [
  "Category check first — we confirm whether labelling is mandatory or voluntary for your product",
  "NABL lab coordination, documents and BEE portal filing handled by one team",
  "Support after approval: star label, validity tracking and renewals",
] as const;

const BEE_STEPS = [
  {
    no: 1,
    title: "Category check",
    desc: "We confirm which S&L category your appliance falls under and whether registration is mandatory or voluntary.",
  },
  {
    no: 2,
    title: "Documents",
    desc: "Company, product and manufacturer records are collected and reviewed before testing or filing starts.",
  },
  {
    no: 3,
    title: "Lab testing",
    desc: "Where required, we coordinate energy-performance testing at a recognised NABL or BEE-empanelled lab.",
  },
  {
    no: 4,
    title: "Portal filing",
    desc: "Brand and model registration is filed on the BEE portal, with query replies handled by our team.",
  },
  {
    no: 5,
    title: "Star label and after-care",
    desc: "You get the star rating, label guidance, and a plan for validity and renewal.",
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

export default function BeeRegistrationLpPage() {
  return (
    <div className={styles.page}>
      <AdsHero
        taglineCount="1–5"
        tagline="star rating under BEE S&L"
        headline="BEE Star Rating Registration in India for Manufacturers, Importers and Brand Owners"
        leadBefore="Get your "
        leadAccent="BEE registration"
        leadAfter=" and star label, end to end."
        subheadline="If you make, import or brand electrical appliances sold in India, the Bureau of Energy Efficiency star label is how buyers compare energy use — and for notified categories it is a condition of sale. We handle testing, documents and portal filing."
        pills={BEE_PILLS}
        checks={BEE_CHECKS}
        ctaLabel="Get a BEE Quote"
        ariaLabel="BEE star rating registration consultation"
        form={
          <AdsEnquireCard
            lead="Share your details. Our team will confirm BEE star rating registration for your product."
            source="lp-bee-registration"
            serviceLabel="Product category"
            serviceOptions={[
              "Not sure",
              "Air conditioner",
              "Refrigerator",
              "LED lamp",
              "Ceiling fan",
              "Other appliance",
            ]}
            successText="Thank you. We will confirm BEE star rating registration for your product and share a roadmap shortly."
            analyticsPageType="lp_bee"
          />
        }
      />
      <AdsBrandMarquee />
      <AdsBeeOverview />
      <AdsProcess
        title={
          <>
            How we complete your <em>BEE registration</em>
          </>
        }
        steps={BEE_STEPS}
      />
      <AdsIndustries />
      <AdsInsideOrnate />
      <AdsCallMe />
      <AdsFaq
        title={
          <>
            BEE registration <em>questions</em>
          </>
        }
        items={FAQ_ITEMS.slice(0, 8)}
      />
    </div>
  );
}
