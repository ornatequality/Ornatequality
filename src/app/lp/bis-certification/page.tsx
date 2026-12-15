import type { Metadata } from "next";
import AdsHero from "@/app/ads/sections/AdsHero";
import AdsEnquireCard from "@/app/ads/sections/AdsEnquireCard";
import AdsBrandMarquee from "@/app/ads/sections/AdsBrandMarquee";
import AdsBisOverview from "@/app/ads/sections/AdsBisOverview";
import AdsProcess from "@/app/ads/sections/AdsProcess";
import AdsIndustries from "@/app/ads/sections/AdsIndustries";
import AdsInsideOrnate from "@/app/ads/sections/AdsInsideOrnate";
import AdsCallMe from "@/app/ads/sections/AdsCallMe";
import AdsFaq from "@/app/ads/sections/AdsFaq";
import { FAQ_ITEMS } from "@/app/services/bis-certification/data/bisCertificationContent";
import { normalizeScheme } from "@/components/lp/bis/scheme";
import styles from "@/styles/ads.module.css";

const CANONICAL = "https://ornatequality.com/lp/bis-certification";
const TITLE = "BIS Certification: ISI Mark, CRS & FMCS | Ornate Quality";
const DESCRIPTION =
  "BIS CRS registration, ISI Mark licence and FMCS certification support from Noida: IS standard check, lab testing, documents and filing till grant.";
const OG_IMAGE = "https://ornatequality.com/images/og-compliance-1200x630.jpg";
const OG_IMAGE_ALT = "Ornate Quality Services compliance team, Noida";

const FORM_SCHEME = {
  default: "Not sure",
  crs: "BIS CRS",
  isi: "ISI Mark",
  fmcs: "FMCS",
} as const;

const BIS_PILLS = ["ISI Mark", "BIS CRS", "FMCS", "Electronics", "Toys", "Steel"] as const;

const BIS_CHECKS = [
  "We confirm the right BIS scheme and Indian Standard before you spend on testing",
  "Lab coordination, documents and BIS portal filing handled by one team",
  "Support after grant: queries, surveillance and renewals",
] as const;

const BIS_STEPS = [
  {
    no: 1,
    title: "Scheme check",
    desc: "We confirm whether your product needs ISI Mark, BIS CRS or FMCS, and which IS code applies.",
  },
  {
    no: 2,
    title: "Documents",
    desc: "Company, product and factory records are collected and reviewed before testing or filing starts.",
  },
  {
    no: 3,
    title: "Lab testing",
    desc: "We plan the models to test, book a BIS-recognised lab and track samples so you do not pay for tests you do not need.",
  },
  {
    no: 4,
    title: "Portal filing",
    desc: "The application is filed with BIS and every query during scrutiny is handled by our team.",
  },
  {
    no: 5,
    title: "Licence and after-care",
    desc: "You get the registration or licence, label guidance, and a plan for surveillance and renewal.",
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

export default async function BisCertificationLpPage({
  searchParams,
}: {
  searchParams: Promise<{ scheme?: string; v?: string }>;
}) {
  const params = await searchParams;
  const scheme = normalizeScheme(params.scheme || params.v);

  return (
    <div className={styles.page}>
      <AdsHero
        taglineCount="3"
        tagline="BIS schemes — ISI, CRS and FMCS"
        headline="BIS Certification in India for Manufacturers, Importers and Brand Owners"
        leadBefore="Get the right "
        leadAccent="BIS scheme"
        leadAfter=" confirmed, then filing handled end to end."
        subheadline="If you make, import or brand a notified product for India, BIS certification is how it legally reaches the market. We confirm ISI Mark, CRS or FMCS, plan testing and file with BIS."
        pills={BIS_PILLS}
        checks={BIS_CHECKS}
        ctaLabel="Get a BIS Quote"
        ariaLabel="BIS certification consultation"
        form={
          <AdsEnquireCard
            lead="Share your details. Our team will confirm the right BIS scheme for your product."
            source="lp-bis-certification"
            serviceLabel="BIS scheme"
            defaultService={FORM_SCHEME[scheme]}
            serviceOptions={["Not sure", "BIS CRS", "ISI Mark", "FMCS"]}
            successText="Thank you. We will confirm the right BIS scheme for your product and share a roadmap shortly."
            analyticsPageType="lp_bis"
          />
        }
      />
      <AdsBrandMarquee />
      <AdsBisOverview />
      <AdsProcess
        title={
          <>
            How we complete your <em>BIS certification</em>
          </>
        }
        steps={BIS_STEPS}
      />
      <AdsIndustries />
      <AdsInsideOrnate />
      <AdsCallMe />
      <AdsFaq
        title={
          <>
            BIS certification <em>questions</em>
          </>
        }
        items={FAQ_ITEMS.slice(0, 8)}
      />
    </div>
  );
}
