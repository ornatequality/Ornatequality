import React from "react";
import Image from "next/image";
import styles from "@/styles/ads.module.css";
import beeVisual from "@/assests/BEE.png";
import beeLogo from "@/assests/serviceslogo/bee.webp";
import AdsSchemeCard from "@/app/ads/sections/AdsSchemeCard";
import {
  BUSINESS_BENEFITS,
  INDUSTRIES_ITEMS,
  SERVICE_INCLUDES,
  WHAT_IS_PARAGRAPHS,
  WHO_NEEDS_INTRO,
  WHO_NEEDS_ITEMS,
} from "@/app/services/bee-certification/data/beeContent";

export default function AdsBeeOverview() {
  return (
    <section className={styles.eprInfo} aria-labelledby="ads-bee-heading">
      <div className={styles.eprInfoInner}>
        <div className={styles.eprIntro}>
          <div className={styles.eprIntroCopy}>
            <p className={styles.indEyebrow}>
              <span aria-hidden="true" />
              BEE registration
            </p>
            <h2 id="ads-bee-heading" className={styles.eprInfoTitle}>
              What is <em>BEE star rating</em> registration?
            </h2>
            <p className={styles.eprInfoLead}>{WHAT_IS_PARAGRAPHS[0]}</p>
            <p className={styles.eprInfoLead}>{WHAT_IS_PARAGRAPHS[1]}</p>
          </div>
          <div className={styles.eprIntroVisual}>
            <Image
              src={beeVisual}
              alt="BEE star rating registration for energy-efficient appliances in India"
              fill
              sizes="(max-width: 900px) 92vw, 440px"
              className={`${styles.eprIntroImage} ${styles.beeIntroImage}`}
            />
          </div>
        </div>

        <h3 className={styles.eprInfoSub}>Appliance categories we register</h3>
        <div className={`${styles.eprStreamGrid} ${styles.schemeGridFive}`}>
          {INDUSTRIES_ITEMS.slice(0, 5).map((item) => (
            <AdsSchemeCard
              key={item.title}
              logo={beeLogo}
              logoAlt="BEE"
              title={item.title}
              text={item.text}
              align="center"
            />
          ))}
        </div>

        <h3 className={styles.eprInfoSub}>Who needs BEE registration?</h3>
        <p className={styles.eprInfoLead}>{WHO_NEEDS_INTRO}</p>
        <div className={styles.eprRoleGrid}>
          {WHO_NEEDS_ITEMS.slice(0, 4).map((row) => (
            <article key={row.title} className={styles.eprRoleCard}>
              <strong>{row.title}</strong>
              <p>{row.text}</p>
            </article>
          ))}
        </div>

        <h3 className={styles.eprInfoSub}>Why BEE star labelling matters</h3>
        <div className={styles.eprRoleGrid}>
          {BUSINESS_BENEFITS.slice(0, 4).map((item) => (
            <article key={item.title} className={styles.eprRoleCard}>
              <strong>{item.title}</strong>
              <p>{item.text}</p>
            </article>
          ))}
        </div>

        <h3 className={styles.eprInfoSub}>What our BEE service includes</h3>
        <ul className={styles.eprIncludeList}>
          {SERVICE_INCLUDES.slice(0, 6).map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
