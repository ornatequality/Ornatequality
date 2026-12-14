import React from "react";
import styles from "../../styles/importance.module.css";
import {
  IconAvoidPenalties,
  IconBusinessGrowth,
  IconLegalCompliance,
  IconMarketTrust,
  IconProductApproval,
} from "./ImportanceIcons";

const ITEMS = [
  {
    no: "01",
    tone: "blue",
    title: "Legal to Sell",
    desc: "Mandatory for products under BIS Quality Control Orders.",
    Icon: IconLegalCompliance,
  },
  {
    no: "02",
    tone: "navy",
    title: "Avoid Penalties",
    desc: "Prevent fines, seized stock and product recalls.",
    Icon: IconAvoidPenalties,
  },
  {
    no: "03",
    tone: "orange",
    title: "Customs Clearance",
    desc: "Imported notified goods need a valid approval at the port.",
    Icon: IconProductApproval,
  },
  {
    no: "04",
    tone: "teal",
    title: "Buyer Trust",
    desc: "ISI and BIS marks reassure distributors and buyers.",
    Icon: IconMarketTrust,
  },
  {
    no: "05",
    tone: "green",
    title: "Marketplaces & Tenders",
    desc: "Asked for by online marketplaces and OEM buyers.",
    Icon: IconBusinessGrowth,
  },
] as const;

export default function Importance() {
  return (
    <section className={styles.section} aria-labelledby="home-importance-heading">
      <div className={styles.container}>
        <div className={styles.top}>
          <div>
            <p className={styles.kicker}>Why it matters</p>
            <h2 id="home-importance-heading" className={styles.heading} data-home-display-heading="">
              Why Product Certification
              <br />
              Matters <em>in India</em>
              <span className={styles.underline} aria-hidden="true" />
            </h2>
          </div>
          <p className={styles.intro}>
            For a notified product, the approval decides whether it can be made, imported, listed or
            sold at all. Getting it right the first time protects your launch date.
          </p>
        </div>

        <div className={styles.row} role="list">
          {ITEMS.map((item) => (
            <article
              key={item.title}
              className={`${styles.item} ${styles[`tone_${item.tone}`]}`}
              role="listitem"
            >
              <span className={styles.num}>{item.no}</span>
              <div className={styles.icon} aria-hidden="true">
                <item.Icon />
              </div>
              <h3 className={styles.itemTitle}>{item.title}</h3>
              <p className={styles.itemDesc}>{item.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
