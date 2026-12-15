"use client";

import React, { useState } from "react";
import styles from "@/styles/ads.module.css";

const FAQS = [
  {
    q: "Which approvals does my product need?",
    a: "It depends on the product, where it is made and how it is sold. Use the checker above for a first view, then share the product name with us and we confirm every approval against the latest notifications.",
  },
  {
    q: "Can you handle more than one approval together?",
    a: "Yes. Many products need two or three approvals, such as BIS CRS, WPC and EPR for a wireless device. We plan them together so testing and documents are shared where possible, and give you one quote.",
  },
  {
    q: "How long does it take?",
    a: "It varies by service, product, lab queue and how complete the documents are. We share a plan for your product after reviewing it.",
  },
  {
    q: "What does it cost?",
    a: "The total usually has government fees, testing or inspection charges where applicable, and our professional fee. Government and lab fees are paid as per official rules. We give you a written quote once we know your product.",
  },
  {
    q: "Can you guarantee approval?",
    a: "No consultant can guarantee a government decision, and you should be careful of anyone who does. We make sure the route, testing and documents are right before filing, which is where most delays and rejections start.",
  },
  {
    q: "Do you inspect factories outside Noida?",
    a: "Tell us the product, quantity and factory location. We confirm inspector availability for that location and share a quote.",
  },
  {
    q: "Do you help foreign manufacturers and importers?",
    a: "Yes. We support FMCS and CRS for foreign manufacturers, including the Authorised Indian Representative, and EPR, LMPC and IEC for importers.",
  },
  {
    q: "What do I need to get started?",
    a: "Just the product name, a photo or datasheet, and where it is made. That is enough for us to map the approvals and the documents to prepare.",
  },
] as const;

export default function AdsFaq({
  items = FAQS,
  title = (
    <>
      Before you get <em>started</em>
    </>
  ),
}: {
  items?: readonly { q: string; a: string }[];
  title?: React.ReactNode;
} = {}) {
  const [open, setOpen] = useState(0);

  return (
    <section className={styles.faq} aria-labelledby="ads-faq-heading">
      <div className={styles.faqInner}>
        <div className={styles.faqCopy}>
          <p className={styles.faqEyebrow}>
            <span aria-hidden="true" />
            Questions
          </p>
          <h2 id="ads-faq-heading" className={styles.faqTitle}>
            {title}
          </h2>
        </div>

        <div className={styles.faqList}>
          {items.map((item, index) => {
            const isOpen = open === index;
            return (
              <div
                key={item.q}
                className={isOpen ? `${styles.faqItem} ${styles.faqItemOpen}` : styles.faqItem}
              >
                <button
                  type="button"
                  className={styles.faqButton}
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? -1 : index)}
                >
                  <span>{item.q}</span>
                  <i aria-hidden="true">{isOpen ? "−" : "+"}</i>
                </button>
                {isOpen ? <p className={styles.faqAnswer}>{item.a}</p> : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
