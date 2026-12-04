import React from "react";
import Image, { type StaticImageData } from "next/image";
import styles from "@/styles/ads.module.css";
import logo from "@/assests/logo.webp";
import electronics from "@/assests/industreslogo/electronics.jpg";
import telecom from "@/assests/industreslogo/telecom.jpg";
import manufacturing from "@/assests/industreslogo/manufacturing.jpg";
import automotive from "@/assests/industreslogo/automotive.jpg";
import oem from "@/assests/industreslogo/oem.jpg";
import importExport from "@/assests/industreslogo/import-export.jpg";
import medical from "@/assests/industreslogo/medical.jpg";
import consumer from "@/assests/industreslogo/consumer.jpg";
import electrical from "@/assests/industreslogo/electrical.jpg";

const PILLS = ["Manufacturers", "Importers", "Brand owners", "E-commerce sellers", "Exporters"] as const;

type Node = {
  label: string;
  src: StaticImageData;
  angle: number;
};

const NODES: Node[] = [
  { label: "Electronics & IT", src: electronics, angle: -90 },
  { label: "Telecommunications", src: telecom, angle: -50 },
  { label: "Manufacturing", src: manufacturing, angle: -10 },
  { label: "Automotive", src: automotive, angle: 30 },
  { label: "OEM / Private Label", src: oem, angle: 70 },
  { label: "Import & Export", src: importExport, angle: 110 },
  { label: "Medical Devices", src: medical, angle: 150 },
  { label: "Consumer Products", src: consumer, angle: 190 },
  { label: "Electrical Products", src: electrical, angle: 230 },
];

function nodeStyle(angle: number): React.CSSProperties {
  const rad = (angle * Math.PI) / 180;
  const x = 50 + 42 * Math.cos(rad);
  const y = 50 + 42 * Math.sin(rad);
  return { left: `${x}%`, top: `${y}%` };
}

export default function AdsIndustries() {
  return (
    <section className={styles.indServe} aria-labelledby="ads-industries-heading">
      <div className={styles.indServeInner}>
        <div className={styles.indCopy}>
          <p className={styles.indEyebrow}>
            <span aria-hidden="true" />
            Industries we serve
          </p>
          <h2 id="ads-industries-heading" className={styles.indTitle}>
            Enabling compliance across <em>every industry</em>
          </h2>
          <p className={styles.indLead}>
            Ornate supports businesses across diverse industries with certification, testing,
            inspection and regulatory compliance, helping them bring safe, compliant products to
            market in India and worldwide.
          </p>
          <div className={styles.indPills}>
            {PILLS.map((pill) => (
              <span key={pill}>{pill}</span>
            ))}
          </div>
          <a className={styles.indCta} href="#consultation-form">
            Check approvals for your product
            <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className={styles.indOrbit} aria-hidden={false}>
          <svg className={styles.indRays} viewBox="0 0 100 100" aria-hidden="true">
            {NODES.map((node) => {
              const rad = (node.angle * Math.PI) / 180;
              const x = 50 + 34 * Math.cos(rad);
              const y = 50 + 34 * Math.sin(rad);
              return (
                <line
                  key={node.label}
                  x1="50"
                  y1="50"
                  x2={x}
                  y2={y}
                  stroke="#f4d3b0"
                  strokeWidth="0.6"
                  strokeDasharray="1.6 1.4"
                />
              );
            })}
          </svg>

          <div className={styles.indHub}>
            <Image src={logo} alt="Ornate Quality" width={140} height={40} />
            <strong>Manufacturing</strong>
            <span>Manufacturers across product categories</span>
            <em>ISO · Factory audits · Inspections</em>
          </div>

          {NODES.map((node) => (
            <figure key={node.label} className={styles.indNode} style={nodeStyle(node.angle)}>
              <span className={styles.indPhoto}>
                <Image src={node.src} alt="" fill sizes="96px" />
              </span>
              <figcaption>{node.label}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
