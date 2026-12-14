import React from "react";
import styles from "../../styles/trustProcess.module.css";

const STEPS = [
  {
    no: "01",
    tone: "navy",
    title: "Requirement Check",
    desc: "We confirm which approvals your product needs and the Indian Standard that applies.",
  },
  {
    no: "02",
    tone: "orange",
    title: "Documentation",
    desc: "We prepare and verify the application, technical file and supporting documents.",
  },
  {
    no: "03",
    tone: "teal",
    title: "Testing & Filing",
    desc: "We coordinate testing at a recognised lab and file with the authority.",
  },
  {
    no: "04",
    tone: "green",
    title: "Approval",
    desc: "We answer regulator queries until your certificate or registration is issued.",
  },
] as const;

export default function TrustProcess() {
  return (
    <section className={styles.section} aria-labelledby="home-process-heading">
      <div className={styles.container}>
        <div className={styles.top}>
          <div>
            <p className={styles.kicker}>How it works</p>
            <h2 id="home-process-heading" className={styles.heading} data-home-display-heading="">
              Our 4-Step
              <br />
              <em>Certification</em> Process
              <span className={styles.underline} aria-hidden="true" />
            </h2>
          </div>
          <p className={styles.intro}>
            The same four steps for every scheme. What changes is the standard, the lab and the
            authority, and we handle each of those for you.
          </p>
        </div>

        <div className={styles.track} role="list">
          {STEPS.map((step) => (
            <a
              key={step.no}
              href="#home-query"
              className={`${styles.card} ${styles[`tone_${step.tone}`]}`}
              role="listitem"
            >
              <span className={styles.num}>{step.no}</span>
              <h3 className={styles.title}>{step.title}</h3>
              <p className={styles.desc}>{step.desc}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
