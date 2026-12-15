import type { Metadata } from "next";
import AdsHero from "@/app/ads/sections/AdsHero";
import AdsBrandMarquee from "@/app/ads/sections/AdsBrandMarquee";
import AdsComplianceChecker from "@/app/ads/sections/AdsComplianceChecker";
import AdsServices from "@/app/ads/sections/AdsServices";
import AdsProcess from "@/app/ads/sections/AdsProcess";
import AdsIndustries from "@/app/ads/sections/AdsIndustries";
import AdsInsideOrnate from "@/app/ads/sections/AdsInsideOrnate";
import AdsCallMe from "@/app/ads/sections/AdsCallMe";
import AdsFaq from "@/app/ads/sections/AdsFaq";
import styles from "@/styles/ads.module.css";

const CANONICAL = "https://ornatequality.com/lp/compliance-services";
const TITLE = "BIS, EPR & WPC Certification Services India | Ornate Quality";
const DESCRIPTION =
  "BIS ISI & CRS, EPR, WPC ETA, BEE, ISO, CE certification and PPI/DPI/FRI inspection in India. Noida-based experts.";
const OG_TITLE = "BIS, EPR & WPC Certification Services in India | Ornate Quality";
const OG_DESCRIPTION =
  "One desk for BIS, EPR, WPC ETA, BEE, ISO, CE approvals and PPI/DPI/FRI inspections in India.";
const TWITTER_DESCRIPTION = "BIS, EPR, WPC ETA, BEE, ISO, CE approvals and inspections in India.";
const OG_IMAGE = "https://ornatequality.com/images/og-compliance-1200x630.jpg";
const OG_IMAGE_ALT = "Ornate Quality Services compliance team, Noida";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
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
    title: OG_TITLE,
    description: OG_DESCRIPTION,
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
    title: OG_TITLE,
    description: TWITTER_DESCRIPTION,
    images: [OG_IMAGE],
  },
};

export default function ComplianceServicesLpPage() {
  return (
    <div className={styles.page}>
      <AdsHero />
      <AdsBrandMarquee />
      <AdsComplianceChecker />
      <AdsServices />
      <AdsProcess />
      <AdsIndustries />
      <AdsInsideOrnate />
      <AdsCallMe />
      <AdsFaq />
    </div>
  );
}
