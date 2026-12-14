import React from "react";
import styles from "@/styles/homeNumbersBar.module.css";

const ITEMS = [
  { value: "15+", label: "Years of experience" },
  { value: "1 Lakh+", label: "Certifications delivered" },
  { value: "500+", label: "Global clients" },
  { value: "98%", label: "Success rate" },
] as const;

export default function HomeNumbersBar({ embedded = false }: { embedded?: boolean }) {
  return (
    <section
      className={embedded ? `${styles.wrap} ${styles.embedded}` : styles.wrap}
      aria-label="Ornate in numbers"
    >
      <div className={styles.bar}>
        <p className={styles.kicker}>
          Ornate
          <br />
          in numbers
        </p>
        <div className={styles.items} role="list">
          {ITEMS.map((item) => (
            <div key={item.label} className={styles.item} role="listitem">
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
