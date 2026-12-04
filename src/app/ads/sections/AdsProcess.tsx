import React from "react";
import styles from "@/styles/ads.module.css";

const STEPS = [
  {
    no: 1,
    title: "Requirement check",
    desc: "We confirm which approvals and inspections your product needs.",
  },
  {
    no: 2,
    title: "Documents",
    desc: "We prepare and review every document before filing.",
  },
  {
    no: 3,
    title: "Testing or inspection",
    desc: "Samples go to the right lab, or our inspector visits the factory.",
  },
  {
    no: 4,
    title: "Filing and follow-up",
    desc: "We file on the official portal and answer every query.",
  },
  {
    no: 5,
    title: "Approval and after-care",
    desc: "You get your approval or report, with reminders for renewals.",
  },
] as const;

export default function AdsProcess() {
  return (
    <section className={styles.howSection} aria-labelledby="ads-how-heading">
      <div className={styles.howInner}>
        <p className={styles.howEyebrow}>
          <span aria-hidden="true" />
          How it works
        </p>
        <h2 id="ads-how-heading" className={styles.howTitle}>
          One process for <em>every service</em>
        </h2>

        <ol className={styles.howTrack}>
          {STEPS.map(({ no, title, desc }) => (
            <li key={no} className={styles.howStep} data-last={no === 5 ? "true" : undefined}>
              <span className={styles.howNum}>{no}</span>
              <h3>{title}</h3>
              <p>{desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
