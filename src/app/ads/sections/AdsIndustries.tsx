"use client";

import React, { useEffect, useRef, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import { playfair } from "@/lib/fonts";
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

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const ICONS: Record<string, React.ReactNode> = {
  chip: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="7" y="7" width="10" height="10" rx="1.5" {...stroke} />
      <path d="M9 3v4M12 3v4M15 3v4M9 17v4M12 17v4M15 17v4M3 9h4M3 12h4M3 15h4M17 9h4M17 12h4M17 15h4" {...stroke} />
    </svg>
  ),
  tower: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3v18M8 8l4-3 4 3M7 21h10" {...stroke} />
      <path d="M8 12a8 8 0 0 1 8 0M6 16a12 12 0 0 1 12 0" {...stroke} />
    </svg>
  ),
  factory: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 21V10l6 4V10l6 4V7l6 3v11H3Z" {...stroke} />
      <path d="M7 21v-3M12 21v-3M17 21v-3" {...stroke} />
    </svg>
  ),
  car: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 15h16l-1.5-5H6.5L4 15Z" {...stroke} />
      <path d="M6.5 10 8 7h8l1.5 3M7 18h.01M17 18h.01" {...stroke} />
    </svg>
  ),
  box: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 8l9-5 9 5-9 5z" {...stroke} />
      <path d="M3 8v8l9 5 9-5V8M12 13v8" {...stroke} />
    </svg>
  ),
  ship: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 16l2 4h14l2-4H3Z" {...stroke} />
      <path d="M5 16V9h8l4 4v3M9 9V5h6" {...stroke} />
    </svg>
  ),
  med: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M9 4h6v4h4v8H5V8h4V4Z" {...stroke} />
      <path d="M12 11v6M9 14h6" {...stroke} />
    </svg>
  ),
  cart: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 5h2l2 12h10l2-8H8" {...stroke} />
      <circle cx="10" cy="20" r="1.4" fill="currentColor" />
      <circle cx="17" cy="20" r="1.4" fill="currentColor" />
    </svg>
  ),
  plug: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M9 7V3M15 7V3M8 7h8v5a4 4 0 0 1-8 0V7Z" {...stroke} />
      <path d="M12 16v5" {...stroke} />
    </svg>
  ),
};

type Node = {
  label: string;
  src: StaticImageData;
  icon: keyof typeof ICONS;
  detail: string;
  approvals: string;
  angle: number;
};

const NODES: Node[] = [
  { label: "Electronics & IT", src: electronics, icon: "chip", detail: "Consumer electronics, IT products and accessories", approvals: "BIS CRS · WPC · E-waste EPR", angle: -90 },
  { label: "Telecommunications", src: telecom, icon: "tower", detail: "Telecom and wireless products", approvals: "TEC (MTCTE) · WPC ETA", angle: -50 },
  { label: "Manufacturing", src: manufacturing, icon: "factory", detail: "Manufacturers across product categories", approvals: "ISO · Factory audits · Inspections", angle: -10 },
  { label: "Automotive", src: automotive, icon: "car", detail: "Automotive components and related products", approvals: "BIS for notified parts · Inspections", angle: 30 },
  { label: "OEM / Private Label", src: oem, icon: "box", detail: "OEMs, private label brands and contract makers", approvals: "BIS · LMPC · Trademark", angle: 70 },
  { label: "Import & Export", src: importExport, icon: "ship", detail: "Regulatory support for importers and exporters", approvals: "IEC · LMPC · FMCS · CE", angle: 110 },
  { label: "Medical Devices", src: medical, icon: "med", detail: "Medical and healthcare devices", approvals: "CDSCO · ISO · NABL testing", angle: 150 },
  { label: "Consumer Products", src: consumer, icon: "cart", detail: "Home, lifestyle and general consumer goods", approvals: "BIS ISI · LMPC · EPR", angle: 190 },
  { label: "Electrical Products", src: electrical, icon: "plug", detail: "Electrical appliances and components", approvals: "BIS ISI · BEE star label · EPR", angle: 230 },
];

function spokePoints(angle: number) {
  const rad = (angle * Math.PI) / 180;
  return {
    x1: 300 + Math.cos(rad) * 128,
    y1: 300 + Math.sin(rad) * 128,
    x2: 300 + Math.cos(rad) * 232,
    y2: 300 + Math.sin(rad) * 232,
  };
}

export default function AdsIndustries({
  ctaHref = "#consultation-form",
}: {
  ctaHref?: string;
}) {
  const hubRef = useRef<HTMLDivElement>(null);
  const hoverRef = useRef(false);
  const [entered, setEntered] = useState(false);
  const [active, setActive] = useState(-1);

  useEffect(() => {
    const el = hubRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries, obs) => {
        if (entries[0]?.isIntersecting) {
          setEntered(true);
          obs.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!entered) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const id = window.setInterval(() => {
      if (hoverRef.current) return;
      setActive((prev) => (prev + 1) % NODES.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, [entered]);

  const current = active >= 0 ? NODES[active] : null;

  return (
    <section className={styles.indServe} aria-labelledby="ads-industries-heading">
      <div className={styles.indServeInner}>
        <div className={styles.indCopy}>
          <p className={styles.indEyebrow}>
            <span aria-hidden="true" />
            Industries we serve
          </p>
          <h2
          id="ads-industries-heading"
            className={`${styles.indTitle} ${playfair.className}`}
            data-home-display-heading=""
            data-furniture-heading=""
          >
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
          <a className={styles.indCta} href={ctaHref}>
            Check approvals for your product
            <span aria-hidden="true">→</span>
          </a>
        </div>

        <div
          ref={hubRef}
          className={`${styles.indOrbit} ${entered ? styles.indOrbitIn : ""}`}
          onMouseLeave={() => {
            hoverRef.current = false;
          }}
        >
          <svg className={styles.indRays} viewBox="0 0 600 600" aria-hidden="true">
            {NODES.map((node) => {
              const p = spokePoints(node.angle);
              return (
                <g key={node.label}>
                  <line x1={p.x1} y1={p.y1} x2={p.x2} y2={p.y2} />
                  <circle className={styles.indSpokeDot} cx={(p.x1 + p.x2) / 2} cy={(p.y1 + p.y2) / 2} r="5" />
                </g>
              );
            })}
          </svg>
          <div className={styles.indRing} aria-hidden="true" />

          <div className={styles.indHub} aria-live="polite">
            <Image src={logo} alt="Ornate Quality" width={140} height={40} />
            <div className={styles.indHx}>
              {current ? (
                <>
                  <strong>{current.label}</strong>
                  <span>{current.detail}</span>
                  <em>{current.approvals}</em>
                </>
              ) : (
                <small>
                  Multi-industry
                  <br />
                  compliance support
                </small>
              )}
            </div>
              </div>

          {NODES.map((node, index) => (
            <button
              key={node.label}
              type="button"
              className={`${styles.indNode} ${active === index ? styles.indNodeOn : ""}`}
              style={{ ["--a" as string]: `${node.angle}deg`, transitionDelay: `${index * 70}ms` }}
              data-i={index}
              onMouseEnter={() => {
                hoverRef.current = true;
                setActive(index);
              }}
              onFocus={() => {
                hoverRef.current = true;
                setActive(index);
              }}
              onClick={() => {
                hoverRef.current = true;
                setActive(index);
              }}
            >
              <span className={styles.indPhoto}>
                <Image src={node.src} alt="" fill sizes="96px" />
                <i aria-hidden="true">{ICONS[node.icon]}</i>
              </span>
              <b>{node.label}</b>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
