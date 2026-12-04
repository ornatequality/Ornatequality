"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import styles from "@/styles/ads.module.css";
import bisIcon from "@/assests/serviceslogo/bis.webp";
import isiIcon from "@/assests/serviceslogo/isi.webp";
import tecIcon from "@/assests/serviceslogo/tec.webp";
import lmpcIcon from "@/assests/serviceslogo/lmpc.webp";
import beeIcon from "@/assests/serviceslogo/bee.webp";
import fmcsIcon from "@/assests/serviceslogo/fmcs.webp";
import wpcIcon from "@/assests/certi-img/wpc.webp";

const PRODUCTS = [
  { id: "electronics", label: "Electronics or IT goods" },
  { id: "electrical", label: "Electrical appliance" },
  { id: "wireless", label: "Wireless or Bluetooth device" },
  { id: "toys", label: "Toys, furniture or footwear" },
  { id: "packaged", label: "Packaged consumer goods" },
  { id: "food", label: "Food product" },
  { id: "medical", label: "Medical device or cosmetic" },
  { id: "industrial", label: "Industrial or other product" },
] as const;

const FLAGS = [
  { id: "imported", label: "Made outside India (imported)" },
  { id: "battery", label: "Has a battery" },
  { id: "plastic", label: "Sold in plastic packaging" },
  { id: "inspection", label: "I want quality checks at my supplier" },
] as const;

type ProductId = (typeof PRODUCTS)[number]["id"];
type FlagId = (typeof FLAGS)[number]["id"];

type Approval = {
  id: string;
  title: string;
  detail: string;
  icon: typeof bisIcon | "recycle" | "inspect";
};

function RecycleIcon() {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
      <path
        fill="#22c55e"
        d="M12 2.2 8.4 8.4H3.2L6.8 2.2h5.2Zm8.8 6.2h-5.2L12 2.2h5.2l3.6 6.2ZM7.1 13.2 3.5 19.4 2 16.8l1.6-2.8 1.6-2.8 1.9 2Zm9.8 0 1.9-2 1.6 2.8 1.6 2.8-1.5 2.6-3.6-6.2ZM8.6 20.2h6.8L12 14l-3.4 6.2Z"
      />
    </svg>
  );
}

function InspectIcon() {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
      <path
        fill="#38bdf8"
        d="M10 3a7 7 0 1 1 4.5 12.4l4.1 4.1-1.4 1.4-4.1-4.1A7 7 0 0 1 10 3Zm0 2a5 5 0 1 0 0 10 5 5 0 0 0 0-10Z"
      />
    </svg>
  );
}

function collectApprovals(product: ProductId, flags: Record<FlagId, boolean>): Approval[] {
  const list: Approval[] = [];
  const add = (item: Approval) => {
    if (!list.some((entry) => entry.id === item.id)) list.push(item);
  };

  if (product === "electronics") {
    add({
      id: "crs",
      title: "BIS CRS Registration",
      detail: "Most electronics and IT goods are notified under CRS.",
      icon: bisIcon,
    });
  }

  if (product === "electrical" || product === "toys" || product === "industrial") {
    add({
      id: "bis",
      title: "BIS (ISI Mark) Certification",
      detail: "Mandatory quality certification for notified Indian Standards.",
      icon: isiIcon,
    });
  }

  if (product === "wireless") {
    add({
      id: "wpc",
      title: "WPC Approval",
      detail: "Equipment Type Approval for wireless and Bluetooth devices.",
      icon: wpcIcon,
    });
    add({
      id: "tec",
      title: "TEC Certification",
      detail: "Telecom equipment may also need TEC compliance.",
      icon: tecIcon,
    });
  }

  if (product === "food") {
    add({
      id: "lmpc",
      title: "LMPC Registration",
      detail: "Legal Metrology packaging rules often apply to packaged food.",
      icon: lmpcIcon,
    });
  }

  if (product === "packaged") {
    add({
      id: "lmpc",
      title: "LMPC Registration",
      detail: "Packaged commodities sold by quantity usually need LMPC.",
      icon: lmpcIcon,
    });
  }

  if (product === "medical") {
    add({
      id: "bis",
      title: "BIS Certification",
      detail: "Many medical and cosmetic products are notified for BIS.",
      icon: bisIcon,
    });
  }

  if (product === "electrical") {
    add({
      id: "bee",
      title: "BEE Registration",
      detail: "Star labelling may apply to notified electrical appliances.",
      icon: beeIcon,
    });
  }

  if (flags.imported && (product === "electrical" || product === "industrial")) {
    add({
      id: "fmcs",
      title: "FMCS Certification",
      detail: "Foreign manufacturers typically follow the FMCS route for BIS.",
      icon: fmcsIcon,
    });
  }

  if (flags.battery) {
    add({
      id: "epr",
      title: "EPR Registration",
      detail:
        "E-waste EPR if the product is listed under the E-Waste Rules. Battery EPR for producers and importers of batteries.",
      icon: "recycle",
    });
  } else if (flags.plastic) {
    add({
      id: "epr",
      title: "EPR Registration",
      detail: "Plastic packaging sold in India usually needs EPR under PWM rules.",
      icon: "recycle",
    });
  }

  if (flags.inspection) {
    add({
      id: "inspection",
      title: "Quality inspection",
      detail: "Factory and product checks with a photo report at production stages.",
      icon: "inspect",
    });
  }

  return list;
}

export default function AdsComplianceChecker() {
  const [product, setProduct] = useState<ProductId>("electronics");
  const [flags, setFlags] = useState<Record<FlagId, boolean>>({
    imported: false,
    battery: true,
    plastic: false,
    inspection: false,
  });

  const approvals = useMemo(() => collectApprovals(product, flags), [product, flags]);
  const count = approvals.length;

  const toggleFlag = (id: FlagId) => {
    setFlags((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section className={styles.checker} aria-labelledby="ads-checker-heading">
      <div className={styles.checkerInner}>
        <p className={styles.checkerEyebrow}>
          <span aria-hidden="true" />
          Compliance checker
        </p>
        <h2 id="ads-checker-heading" className={styles.checkerTitle}>
          Which approvals does your product <em>need?</em>
        </h2>
        <p className={styles.checkerLead}>
          Most products need more than one. Pick your product type and tick what applies to see the
          approvals that usually come up. We confirm each one against the latest notification.
        </p>

        <div className={styles.checkerGrid}>
          <div className={styles.checkerPanel}>
            <div className={styles.checkerStep}>
              <span className={styles.checkerStepNum}>1</span>
              <h3>What is your product?</h3>
            </div>
            <div className={styles.checkerPills} role="radiogroup" aria-label="Product type">
              {PRODUCTS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="radio"
                  aria-checked={product === item.id}
                  className={
                    product === item.id ? `${styles.checkerPill} ${styles.checkerPillOn}` : styles.checkerPill
                  }
                  onClick={() => setProduct(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className={styles.checkerStep}>
              <span className={styles.checkerStepNum}>2</span>
              <h3>Tick what applies</h3>
            </div>
            <div className={styles.checkerFlags}>
              {FLAGS.map((item) => (
                <label
                  key={item.id}
                  className={
                    flags[item.id] ? `${styles.checkerFlag} ${styles.checkerFlagOn}` : styles.checkerFlag
                  }
                >
                  <input
                    type="checkbox"
                    checked={flags[item.id]}
                    onChange={() => toggleFlag(item.id)}
                  />
                  <span className={styles.checkerCheck} aria-hidden="true" />
                  <span>{item.label}</span>
                </label>
              ))}
            </div>
          </div>

          <aside className={styles.checkerResult}>
            <p className={styles.checkerResultKicker}>Likely approvals for your product</p>
            <h3 className={styles.checkerResultTitle}>
              {count} {count === 1 ? "approval" : "approvals"} to plan for
            </h3>

            <div className={styles.checkerResults}>
              {approvals.map((item) => (
                <div key={item.id} className={styles.checkerResultCard}>
                  <span className={styles.checkerResultIcon}>
                    {item.icon === "recycle" ? (
                      <RecycleIcon />
                    ) : item.icon === "inspect" ? (
                      <InspectIcon />
                    ) : (
                      <Image src={item.icon} alt="" fill sizes="36px" />
                    )}
                  </span>
                  <div>
                    <strong>{item.title}</strong>
                    <p>{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            <a className={styles.checkerCta} href="#consultation-form">
              Get One Quote for All
              <span aria-hidden="true">→</span>
            </a>
            <p className={styles.checkerNote}>
              A guide, not a final decision. Applicability depends on the exact product and the latest
              notification, which we confirm for you.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
