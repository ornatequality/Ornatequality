import React from "react";
import Image from "next/image";
import ContactForm from "@/components/forms/ContactForm";
import { playfair } from "@/lib/fonts";
import styles from "@/styles/ads.module.css";
import officePhoto from "@/assests/office-team.jpg";
import bisIcon from "@/assests/serviceslogo/bis.webp";
import isiIcon from "@/assests/serviceslogo/isi.webp";
import wpcIcon from "@/assests/certi-img/wpc.webp";
import tecIcon from "@/assests/serviceslogo/tec.webp";
import lmpcIcon from "@/assests/serviceslogo/lmpc.webp";
import beeIcon from "@/assests/serviceslogo/bee.webp";
import fmcsIcon from "@/assests/serviceslogo/fmcs.webp";

const PILLS = ["BIS", "BIS CRS", "EPR", "WPC", "BEE", "LMPC", "Inspection"] as const;

const CHECKS = [
  "We check which approvals apply before you spend on testing",
  "Documents, lab testing, portal filing and follow-up in one place",
  "Inspections at every production stage, with a clear photo report",
] as const;

const CERT_BADGES = [
  { label: "BIS", src: bisIcon },
  { label: "ISI", src: isiIcon },
  { label: "CRS", src: bisIcon },
  { label: "WPC", src: wpcIcon },
  { label: "TEC", src: tecIcon },
  { label: "LMPC", src: lmpcIcon },
  { label: "BEE", src: beeIcon },
  { label: "FMCS", src: fmcsIcon },
] as const;

const WHATSAPP_HREF =
  "https://wa.me/919266877738?text=" +
  encodeURIComponent("Hi, I would like help with product certification.");

function IconCheck() {
  return (
    <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
      <circle cx="10" cy="10" r="10" fill="#dcfce7" />
      <path
        d="M6.2 10.3 8.6 12.7 13.8 7.4"
        fill="none"
        stroke="#16a34a"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconWhatsApp(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" {...props}>
      <path
        fill="currentColor"
        d="M20 11.5A8.5 8.5 0 0 1 7.3 18.8L4 20l1.3-3.2A8.5 8.5 0 1 1 20 11.5Zm-8.5 6.7c.9 0 1.8-.2 2.6-.5l.6-.3.6.2 1.6.4-.4-1.5-.2-.6.3-.6a6.5 6.5 0 1 0-5.1 2.9Zm3.6-4.7c-.2-.1-1.2-.6-1.4-.7-.2-.1-.3-.1-.5.1l-.7.8c-.1.2-.3.2-.5.1-.9-.4-1.7-1.1-2.2-2-.1-.2 0-.3.1-.5l.4-.5c.1-.2.2-.3.1-.5l-.6-1.4c-.2-.4-.3-.4-.5-.4h-.4c-.2 0-.5.1-.7.3-.7.7-.9 1.8-.2 3 .8 1.4 1.8 2.5 3.3 3.3 1.4.7 2 .8 2.7.7.4 0 1.2-.4 1.4-.9.1-.4.1-.8 0-.9-.1-.1-.2-.1-.4-.2Z"
      />
    </svg>
  );
}

type AdsHeroCopy = {
  taglineCount?: string;
  tagline?: string;
  headline?: string;
  leadBefore?: string;
  leadAccent?: string;
  leadAfter?: string;
  subheadline?: string;
  pills?: readonly string[];
  checks?: readonly string[];
  ctaLabel?: string;
  ariaLabel?: string;
  form?: React.ReactNode;
};

export default function AdsHero({
  taglineCount = "27+",
  tagline = "certifications, registrations and inspections",
  headline = "Product Certification, Registration and Inspection Services in India",
  leadBefore = "Get your ",
  leadAccent = "EPR registration",
  leadAfter = " handled end to end.",
  subheadline = "One team for every approval your product needs: BIS, EPR, WPC, BEE, LMPC and more, plus quality inspections at your supplier's factory.",
  pills = PILLS,
  checks = CHECKS,
  ctaLabel = "Find My Approvals",
  ariaLabel = "Product certification consultation",
  form,
}: AdsHeroCopy = {}) {
  return (
    <section className={styles.hero} aria-label={ariaLabel}>
      <div className={form ? `${styles.heroInner} ${styles.heroInnerEnquire}` : styles.heroInner}>
        <div className={form ? `${styles.heroLeft} ${styles.heroLeftFit}` : styles.heroLeft}>
          <p className={styles.tagline}>
            <span className={styles.taglineCount}>{taglineCount}</span>
            {tagline}
          </p>

          <h1 className={styles.headline}>{headline}</h1>

          <p className={styles.leadLine}>
            {leadBefore}
            <span>{leadAccent}</span>
            {leadAfter}
          </p>

          <p className={styles.subheadline}>{subheadline}</p>

          <div className={styles.pillRow} aria-label="Services">
            {pills.map((pill) => (
              <span key={pill} className={styles.pill}>
                {pill}
              </span>
            ))}
          </div>

          <ul className={styles.checkList}>
            {checks.map((item) => (
              <li key={item}>
                <IconCheck />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className={styles.ctaRow}>
            <a className={styles.ctaPrimary} href="#consultation-form">
              {ctaLabel}
              <span aria-hidden="true">→</span>
            </a>
            <a
              className={styles.ctaWhatsapp}
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noreferrer"
              data-cursor="whatsapp"
            >
              <IconWhatsApp />
              WhatsApp Us
            </a>
          </div>
        </div>

        <div
          className={form ? `${styles.heroRight} ${styles.heroEnquire}` : styles.heroRight}
          id="consultation-form"
        >
          {form ?? (
          <div className={styles.consultCard}>
            <div className={styles.consultPhoto}>
              <Image
                src={officePhoto}
                alt="Ornate Quality consultant at our Sector 94, Noida office"
                fill
                sizes="(max-width: 900px) 92vw, 360px"
                quality={82}
                priority
              />
              <span className={styles.officeChip}>
                <span className={styles.officeDot} aria-hidden="true" />
                Our office, Sector 94, Noida
              </span>
              <div className={styles.photoTrust}>
                <span className={styles.photoTrustIcon} aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="28" height="28">
                    <path
                      fill="currentColor"
                      d="M12 2 4 5v6c0 5.2 3.4 10 8 11 4.6-1 8-5.8 8-11V5l-8-3Zm-1.1 14.2-3.4-3.4 1.4-1.4 2 2 4.3-4.3 1.4 1.4-5.7 5.7Z"
                    />
                  </svg>
                </span>
                <div>
                  <b>Trusted by 1 Lakh+</b>
                  <span>businesses across India</span>
                </div>
              </div>
            </div>

            <span className={styles.yearsBadge} aria-hidden="true">
              <strong>15+</strong>
              YEARS
              <em>OF TRUST &amp; EXCELLENCE</em>
            </span>

            <div className={styles.consultForm}>
              <div className={styles.formHeader}>
                <span className={styles.formHeaderIcon} aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="20" height="20">
                    <path
                      fill="currentColor"
                      d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Zm0 2c-3.3 0-6 1.6-6 3.5V20h12v-2.5c0-1.9-2.7-3.5-6-3.5Z"
                    />
                  </svg>
                </span>
                <h2 className={`${styles.formCardTitle} ${playfair.className}`}>
                  Book an Expert Consultation
                </h2>
              </div>
              <p className={styles.formCardSubtitle}>
                Fill in your details and our compliance expert will get in touch with you shortly.
              </p>

              <ContactForm variant="ads" />
            </div>

            <div className={styles.heroCerts} aria-label="Certifications we support">
              {CERT_BADGES.map(({ label, src }) => (
                <div key={label} className={styles.heroCert}>
                  <span className={styles.heroCertIcon}>
                    <Image src={src} alt="" fill sizes="36px" />
                  </span>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
          )}
        </div>
      </div>
    </section>
  );
}
