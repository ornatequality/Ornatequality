import React from "react";
import Image from "next/image";
import styles from "@/styles/ads.module.css";
import eprVisual from "@/assests/EPR.png";
import eprLogo from "@/assests/serviceslogo/epr.webp";
import AdsSchemeCard from "@/app/ads/sections/AdsSchemeCard";
import {
  OBLIGATED_ROLES,
  SERVICE_INCLUDES,
  WASTE_STREAMS_ROWS,
  WHAT_IS_PARAGRAPHS,
  WHO_NEEDS_INTRO,
  WHY_MATTERS_ITEMS,
} from "@/app/services/epr-registration/data/eprContent";

export default function AdsEprOverview() {
  return (
    <section className={styles.eprInfo} aria-labelledby="ads-epr-heading">
      <div className={styles.eprInfoInner}>
        <div className={styles.eprIntro}>
          <div className={styles.eprIntroCopy}>
            <p className={styles.indEyebrow}>
              <span aria-hidden="true" />
              EPR registration
            </p>
            <h2 id="ads-epr-heading" className={styles.eprInfoTitle}>
              What is <em>EPR registration</em> in India?
            </h2>
            <p className={styles.eprInfoLead}>{WHAT_IS_PARAGRAPHS[0]}</p>
            <p className={styles.eprInfoLead}>{WHAT_IS_PARAGRAPHS[1]}</p>
          </div>
          <div className={styles.eprIntroVisual}>
            <Image
              src={eprVisual}
              alt="EPR registration in India — CPCB certificate, recycling and producer responsibility"
              fill
              sizes="(max-width: 900px) 92vw, 440px"
              className={styles.eprIntroImage}
            />
          </div>
        </div>

        <h3 className={styles.eprInfoSub}>Five waste streams we register</h3>
        <div className={`${styles.eprStreamGrid} ${styles.schemeGridFive}`}>
          {WASTE_STREAMS_ROWS.map((row) => (
            <AdsSchemeCard
              key={row.wasteStream}
              logo={eprLogo}
              logoAlt="EPR"
              title={row.wasteStream}
              meta={row.governingRules}
              text={row.whoMustRegister}
              align="center"
            />
          ))}
        </div>

        <h3 className={styles.eprInfoSub}>Who needs EPR registration?</h3>
        <p className={styles.eprInfoLead}>{WHO_NEEDS_INTRO}</p>
        <div className={styles.eprRoleGrid}>
          {OBLIGATED_ROLES.map((row) => (
            <article key={row.role} className={styles.eprRoleCard}>
              <strong>{row.role}</strong>
              <p>{row.whoCovers}</p>
              <em>{row.obligation}</em>
            </article>
          ))}
        </div>

        <h3 className={styles.eprInfoSub}>Why EPR compliance matters</h3>
        <div className={styles.eprRoleGrid}>
          {WHY_MATTERS_ITEMS.slice(0, 4).map((item) => (
            <article key={item.title} className={styles.eprRoleCard}>
              <strong>{item.title}</strong>
              <p>{item.text}</p>
            </article>
          ))}
        </div>

        <h3 className={styles.eprInfoSub}>What our EPR service includes</h3>
        <ul className={styles.eprIncludeList}>
          {SERVICE_INCLUDES.slice(0, 6).map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
