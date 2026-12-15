import React from "react";
import Image from "next/image";
import styles from "@/styles/ads.module.css";
import bisVisual from "@/assests/BIS Certification Office Desk Scene.png";
import isiLogo from "@/assests/isi-logo.png";
import crsLogo from "@/assests/crs-logo.png";
import fmcsLogo from "@/assests/fmcs-logo.png";
import AdsSchemeCard from "@/app/ads/sections/AdsSchemeCard";
import {
  BENEFITS_ITEMS,
  INTRO_PARAGRAPHS,
  SCHEME_ROWS,
  WHAT_IS_INTRO,
  WHO_NEEDS_INTRO,
  WHO_NEEDS_ITEMS,
  WHY_IMPORTANT_ITEMS,
} from "@/app/services/bis-certification/data/bisCertificationContent";

const SCHEME_LOGOS = [
  { logo: isiLogo, alt: "ISI Mark" },
  { logo: crsLogo, alt: "BIS CRS" },
  { logo: fmcsLogo, alt: "FMCS" },
] as const;

const WHO_CARDS = [
  { title: "Indian manufacturers", text: WHO_NEEDS_ITEMS[0] },
  { title: "Importers", text: WHO_NEEDS_ITEMS[1] },
  { title: "Foreign manufacturers", text: WHO_NEEDS_ITEMS[2] },
  { title: "Brand owners", text: WHO_NEEDS_ITEMS[4] },
];

export default function AdsBisOverview() {
  return (
    <section className={styles.eprInfo} aria-labelledby="ads-bis-heading">
      <div className={styles.eprInfoInner}>
        <div className={styles.eprIntro}>
          <div className={styles.eprIntroCopy}>
            <p className={styles.indEyebrow}>
              <span aria-hidden="true" />
              BIS certification
            </p>
            <h2 id="ads-bis-heading" className={styles.eprInfoTitle}>
              What is <em>BIS certification</em> in India?
            </h2>
            <p className={styles.eprInfoLead}>{WHAT_IS_INTRO}</p>
            <p className={styles.eprInfoLead}>{INTRO_PARAGRAPHS[1]}</p>
          </div>
          <div className={styles.eprIntroVisual}>
            <Image
              src={bisVisual}
              alt="BIS certification in India — ISI Mark, CRS and FMCS"
              fill
              sizes="(max-width: 900px) 92vw, 380px"
              className={`${styles.eprIntroImage} ${styles.bisIntroImage}`}
            />
          </div>
        </div>

        <h3 className={styles.eprInfoSub}>BIS schemes we handle</h3>
        <div className={`${styles.eprStreamGrid} ${styles.bisSchemeGrid}`}>
          {SCHEME_ROWS.map((row, index) => (
            <AdsSchemeCard
              key={row.scheme}
              logo={SCHEME_LOGOS[index].logo}
              logoAlt={SCHEME_LOGOS[index].alt}
              title={row.scheme}
              meta={row.who}
              text={row.summary}
              align="center"
            />
          ))}
        </div>

        <h3 className={styles.eprInfoSub}>Who needs BIS certification?</h3>
        <p className={styles.eprInfoLead}>{WHO_NEEDS_INTRO}</p>
        <div className={styles.eprRoleGrid}>
          {WHO_CARDS.map((row) => (
            <article key={row.title} className={styles.eprRoleCard}>
              <strong>{row.title}</strong>
              <p>{row.text}</p>
            </article>
          ))}
        </div>

        <h3 className={styles.eprInfoSub}>Why BIS certification matters</h3>
        <div className={styles.eprRoleGrid}>
          {WHY_IMPORTANT_ITEMS.slice(0, 4).map((item) => (
            <article key={item.title} className={styles.eprRoleCard}>
              <strong>{item.title}</strong>
              <p>{item.text}</p>
            </article>
          ))}
        </div>

        <h3 className={styles.eprInfoSub}>What our BIS service includes</h3>
        <ul className={styles.eprIncludeList}>
          {BENEFITS_ITEMS.slice(0, 6).map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
