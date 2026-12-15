import React from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "../../styles/about.module.css";
import chetan from "../../assests/chetan-sharma.jpg";

export default function About() {
  return (
    <section className={styles.about} aria-labelledby="home-about-heading">
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.media}>
            <div className={styles.photoWrap}>
              <Image
                src={chetan}
                alt="Chetan Sharma, Director at Ornate Quality Services, Noida"
                fill
                sizes="(max-width: 900px) 92vw, 520px"
                className={styles.photo}
                quality={82}
              />
            </div>
            <div className={styles.sinceBadge} aria-hidden="true">
              <span>
                <small>SINCE</small>
                <strong>2013</strong>
              </span>
            </div>
            <div className={styles.officePin}>
              <span aria-hidden="true" />
              <p>
                <strong>Office in Noida</strong>
                <em>Astralis Tower, Sector 94</em>
              </p>
            </div>
            <div className={styles.exportChip}>
              <span aria-hidden="true">🛡</span>
              <p>
                1 export per file
                <small>First call to certificate</small>
              </p>
            </div>
            <div className={styles.personCard}>
              <span className={styles.personAvatar} aria-hidden="true">
                CS
              </span>
              <p>
                <strong>Chetan Sharma</strong>
                <span>Director, Ornate Quality Services Pvt. Ltd.</span>
              </p>
            </div>
          </div>

          <div className={styles.copy}>
            <p className={styles.kicker}>About Ornate</p>
            <h2 id="home-about-heading" className={styles.title} data-home-display-heading="">
              A compliance partner
              <br />
              <em>you can meet in person</em>
            </h2>
            <p className={styles.body}>
              Ornate Quality Services Pvt. Ltd. helps manufacturers, importers, exporters and global
              brands get their products approved for India. Since 2013 we have handled BIS (ISI, CRS
              and FMCS), WPC, TEC, BEE, EPR, LMPC and more, along with lab testing, technical documents
              and factory inspections.
            </p>
            <p className={styles.body}>
              We believe compliance is about trust as much as rules. Every client gets a clear plan
              before testing starts, honest timelines and one team that stays with the file from the
              first call to the final certificate.
            </p>
            <blockquote className={styles.quote}>
              <span className={styles.quoteMark} aria-hidden="true">
                “
              </span>
              <p>
                <strong>Chetan Sharma</strong> is a Director of Ornate Quality Services and leads the
                team from our office at Astralis Tower, Sector 94, Noida. Under his direction, Ornate
                has grown into a team that serves brands across India and abroad, built on
                transparency, precision and client success.
              </p>
              <a href="mailto:chetan@ornatequality.com">chetan@ornatequality.com</a>
            </blockquote>

            <div className={styles.timeline} aria-label="Company timeline">
              <div className={styles.timeItem}>
                <i aria-hidden="true" />
                <strong>2013</strong>
                <span>Company founded</span>
              </div>
              <div className={styles.timeItem}>
                <i aria-hidden="true" />
                <strong>2015</strong>
                <span>1,000+ certifications</span>
              </div>
              <div className={styles.timeItem}>
                <i aria-hidden="true" />
                <strong>2018</strong>
                <span>Pan-India expansion</span>
              </div>
              <div className={styles.timeItem}>
                <i aria-hidden="true" />
                <strong>2021</strong>
                <span>Global client network</span>
              </div>
              <div className={styles.timeItem} data-accent="true">
                <i aria-hidden="true" />
                <strong>2026</strong>
                <span>1 Lakh+ certifications</span>
              </div>
            </div>

            <div className={styles.actions}>
              <Link className={styles.primary} href="#home-query">
                Talk to Our Team <span aria-hidden="true">→</span>
              </Link>
              <Link className={styles.secondary} href="/about">
                Read Our Story
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
