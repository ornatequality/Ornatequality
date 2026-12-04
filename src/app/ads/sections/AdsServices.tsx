"use client";

import React, { useMemo, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import styles from "@/styles/ads.module.css";
import isiIcon from "@/assests/serviceslogo/isi.webp";
import bisIcon from "@/assests/serviceslogo/bis.webp";
import fmcsIcon from "@/assests/serviceslogo/fmcs.webp";
import isoIcon from "@/assests/serviceslogo/iso.webp";
import ceIcon from "@/assests/serviceslogo/ce.webp";
import eprIcon from "@/assests/serviceslogo/epr.webp";
import beeIcon from "@/assests/serviceslogo/bee.webp";
import lmpcIcon from "@/assests/serviceslogo/lmpc.webp";
import tecIcon from "@/assests/serviceslogo/tec.webp";
import iecIcon from "@/assests/serviceslogo/iec.webp";
import gemIcon from "@/assests/serviceslogo/gem.webp";
import fssaiIcon from "@/assests/serviceslogo/fssai.webp";
import nablIcon from "@/assests/serviceslogo/nabl.webp";
import rohsIcon from "@/assests/serviceslogo/rohs.webp";
import auditIcon from "@/assests/serviceslogo/audit.webp";
import docIcon from "@/assests/serviceslogo/doc.webp";
import pesoIcon from "@/assests/serviceslogo/peso.webp";
import wpcIcon from "@/assests/certi-img/wpc.webp";
import tmIcon from "@/assests/certi-img/trademark.webp";

type Tone = "cert" | "reg" | "inspect" | "test";

type Service = {
  id: string;
  title: string;
  desc: string;
  category: Tone;
  categoryLabel: string;
  icon?: StaticImageData;
  badge?: string;
  included: string[];
  keywords: string;
};

const CAT_META: Record<Tone, { label: string; count: number }> = {
  cert: { label: "Product certification", count: 7 },
  reg: { label: "Registrations and approvals", count: 9 },
  inspect: { label: "Inspection and quality", count: 7 },
  test: { label: "Testing, audit and documents", count: 4 },
};

const SERVICES: Service[] = [
  {
    id: "isi",
    title: "BIS ISI Mark Certification",
    desc: "For Indian manufacturers of products under a Quality Control Order.",
    category: "cert",
    categoryLabel: "Product certification",
    icon: isiIcon,
    included: ["Scheme mapping", "Document file", "Lab coordination", "BIS follow-up"],
    keywords: "bis isi mark quality control order",
  },
  {
    id: "crs",
    title: "BIS CRS Registration",
    desc: "For electronics and IT goods under the Compulsory Registration Scheme.",
    category: "cert",
    categoryLabel: "Product certification",
    icon: bisIcon,
    included: ["CRS applicability", "Test reports", "Portal filing", "Grant follow-up"],
    keywords: "bis crs electronics it compulsory registration",
  },
  {
    id: "fmcs",
    title: "FMCS Certification",
    desc: "For factories outside India that need the ISI mark.",
    category: "cert",
    categoryLabel: "Product certification",
    icon: fmcsIcon,
    included: ["AIR appointment", "Factory audit prep", "Sample testing", "BIS liaison"],
    keywords: "fmcs foreign manufacturer isi",
  },
  {
    id: "iso",
    title: "ISO Certification",
    desc: "Management system certification such as ISO 9001, 14001 and 45001.",
    category: "cert",
    categoryLabel: "Product certification",
    icon: isoIcon,
    included: ["Gap assessment", "Documentation", "Internal audit", "Certification body coordination"],
    keywords: "iso 9001 14001 45001 management",
  },
  {
    id: "ce",
    title: "CE Certification",
    desc: "For manufacturers exporting products to the European market.",
    category: "cert",
    categoryLabel: "Product certification",
    icon: ceIcon,
    included: ["Directive mapping", "Technical file", "DoC support", "Notified body route"],
    keywords: "ce europe export",
  },
  {
    id: "cdsco",
    title: "CDSCO Registration",
    desc: "For importers and makers of medical devices and cosmetics.",
    category: "cert",
    categoryLabel: "Product certification",
    badge: "CDSCO",
    included: ["Classification", "Document dossier", "Portal filing", "Query handling"],
    keywords: "cdsco medical device cosmetic",
  },
  {
    id: "peso",
    title: "PESO / CCOE Approval",
    desc: "For petroleum, gas cylinders, explosives and other hazardous goods.",
    category: "cert",
    categoryLabel: "Product certification",
    icon: pesoIcon,
    included: ["Scheme check", "Drawings review", "Application filing", "Inspection coordination"],
    keywords: "peso ccoe petroleum gas explosives",
  },
  {
    id: "epr",
    title: "EPR Registration",
    desc: "For producers, importers and brand owners of plastic packaging, e-waste and batteries.",
    category: "reg",
    categoryLabel: "Registrations and approvals",
    icon: eprIcon,
    included: ["Category mapping", "Portal registration", "Returns support", "Target planning"],
    keywords: "epr plastic e-waste battery",
  },
  {
    id: "wpc",
    title: "WPC ETA Approval",
    desc: "For Wi-Fi, Bluetooth and other wireless devices sold in India.",
    category: "reg",
    categoryLabel: "Registrations and approvals",
    icon: wpcIcon,
    included: ["RF review", "ETA filing", "Sample coordination", "Grant follow-up"],
    keywords: "wpc eta wireless bluetooth wifi",
  },
  {
    id: "bee",
    title: "BEE Star Rating Registration",
    desc: "For appliances under the star labelling programme.",
    category: "reg",
    categoryLabel: "Registrations and approvals",
    icon: beeIcon,
    included: ["Model listing", "Lab testing", "Label artwork", "Portal filing"],
    keywords: "bee star rating energy",
  },
  {
    id: "lmpc",
    title: "LMPC Registration",
    desc: "For importers, packers and manufacturers of pre-packaged goods.",
    category: "reg",
    categoryLabel: "Registrations and approvals",
    icon: lmpcIcon,
    included: ["Label review", "Application", "Declaration support", "Grant follow-up"],
    keywords: "lmpc packaging legal metrology",
  },
  {
    id: "tec",
    title: "TEC Certification",
    desc: "For telecom equipment under the MTCTE scheme.",
    category: "reg",
    categoryLabel: "Registrations and approvals",
    icon: tecIcon,
    included: ["MTCTE mapping", "Test reports", "Portal filing", "TEC queries"],
    keywords: "tec mtcte telecom",
  },
  {
    id: "tm",
    title: "Trademark Registration",
    desc: "Protect your brand name and logo in India.",
    category: "reg",
    categoryLabel: "Registrations and approvals",
    icon: tmIcon,
    included: ["Search", "Class selection", "Filing", "Objection support"],
    keywords: "trademark brand logo tm",
  },
  {
    id: "iec",
    title: "IEC Registration",
    desc: "Importer Exporter Code for businesses that import or export.",
    category: "reg",
    categoryLabel: "Registrations and approvals",
    icon: iecIcon,
    included: ["DGFT filing", "Document check", "IEC issuance follow-up"],
    keywords: "iec importer exporter dgft",
  },
  {
    id: "gem",
    title: "GeM Registration",
    desc: "Sell to government buyers on the Government e-Marketplace.",
    category: "reg",
    categoryLabel: "Registrations and approvals",
    icon: gemIcon,
    included: ["Seller profile", "Catalogue listing", "Compliance checks"],
    keywords: "gem government marketplace",
  },
  {
    id: "fssai",
    title: "FSSAI Registration",
    desc: "Food business registration or licence.",
    category: "reg",
    categoryLabel: "Registrations and approvals",
    icon: fssaiIcon,
    included: ["Licence type", "Document file", "Portal filing", "Grant follow-up"],
    keywords: "fssai food licence",
  },
  {
    id: "ppi",
    title: "Pre-Production Inspection (PPI)",
    desc: "Checks raw materials, components and readiness before production starts.",
    category: "inspect",
    categoryLabel: "Inspection and quality",
    badge: "PPI",
    included: ["Material check", "Line readiness", "Photo report"],
    keywords: "ppi pre production inspection",
  },
  {
    id: "dpi",
    title: "During Production Inspection (DPI)",
    desc: "Checks early production units so defects are fixed in time.",
    category: "inspect",
    categoryLabel: "Inspection and quality",
    badge: "DPI",
    included: ["In-line sampling", "Defect classification", "Photo report"],
    keywords: "dpi during production inspection",
  },
  {
    id: "fri",
    title: "Final Random Inspection (FRI)",
    desc: "AQL-based random sampling of finished, packed goods before shipment.",
    category: "inspect",
    categoryLabel: "Inspection and quality",
    badge: "FRI",
    included: ["AQL sampling", "Packing check", "Shipment verdict"],
    keywords: "fri final random inspection aql",
  },
  {
    id: "cli",
    title: "Container Loading Inspection (CLI)",
    desc: "Supervises loading so the right goods leave in the right condition.",
    category: "inspect",
    categoryLabel: "Inspection and quality",
    badge: "CLI",
    included: ["Loading watch", "Seal check", "Photo report"],
    keywords: "cli container loading",
  },
  {
    id: "fpi",
    title: "Factory and Process Inspection",
    desc: "Assesses your supplier's facility, processes and quality system.",
    category: "inspect",
    categoryLabel: "Inspection and quality",
    badge: "FPI",
    included: ["Process walk", "QMS review", "Capability report"],
    keywords: "factory process inspection",
  },
  {
    id: "piqm",
    title: "Product Inspection and Quality Monitoring",
    desc: "Ongoing inspection programme for repeat orders and suppliers.",
    category: "inspect",
    categoryLabel: "Inspection and quality",
    badge: "PIQM",
    included: ["Repeat visits", "Trend reports", "Supplier scorecard"],
    keywords: "product inspection quality monitoring",
  },
  {
    id: "tpi",
    title: "Third-Party Inspection (TPI)",
    desc: "Independent inspection for buyers, projects and tenders.",
    category: "inspect",
    categoryLabel: "Inspection and quality",
    badge: "TPI",
    included: ["Independent inspector", "Witness tests", "Tender report"],
    keywords: "third party inspection tpi",
  },
  {
    id: "nabl",
    title: "NABL Lab Testing",
    desc: "Product testing through NABL-accredited laboratories.",
    category: "test",
    categoryLabel: "Testing, audit and documents",
    icon: nablIcon,
    included: ["Lab selection", "Sample handling", "Test report review"],
    keywords: "nabl lab testing",
  },
  {
    id: "rohs",
    title: "RoHS Compliance",
    desc: "Restriction of hazardous substances in electrical and electronic products.",
    category: "test",
    categoryLabel: "Testing, audit and documents",
    icon: rohsIcon,
    included: ["Restricted substances check", "Test plan", "Declaration support"],
    keywords: "rohs hazardous substances",
  },
  {
    id: "audit",
    title: "Audit Services",
    desc: "Domestic and international factory, supplier, social and QMS audits.",
    category: "test",
    categoryLabel: "Testing, audit and documents",
    icon: auditIcon,
    included: ["Audit plan", "On-site audit", "CAPA follow-up"],
    keywords: "audit factory supplier social qms",
  },
  {
    id: "docs",
    title: "Technical Documentation",
    desc: "Technical files and records that certifications need.",
    category: "test",
    categoryLabel: "Testing, audit and documents",
    icon: docIcon,
    included: ["Technical file", "Label pack", "Test evidence folder"],
    keywords: "technical documentation files",
  },
];

const SERVICE_HREF: Record<string, string> = {
  isi: "/services/bis-certification/isi-mark-certification",
  crs: "/services/bis-certification/bis-crs-registration",
  fmcs: "/services/bis-fmcs-certification",
  iso: "/services/iso-certification",
  ce: "/services/ce-certification",
  cdsco: "/services/cdsco-registration",
  peso: "/services/peso-ccoe-registration",
  epr: "/services/epr-registration",
  wpc: "/services/wpc-eta-approval",
  bee: "/services/bee-certification",
  lmpc: "/services/lmpc-registration",
  tec: "/services/tec-certification",
  tm: "/services/trademark-registration",
  iec: "/services/iec-registration",
  gem: "/services/gem-registration",
  fssai: "/services/fssai-registration",
  ppi: "/services/pre-production-inspection",
  dpi: "/services/during-production-inspection",
  fri: "/services/final-random-inspection",
  cli: "/services/container-loading-inspection",
  fpi: "/services/factory-process-inspection",
  piqm: "/services/product-inspection-quality-monitoring",
  tpi: "/services/third-party-inspection",
  nabl: "/services/nabl-lab-testing-services",
  rohs: "/services/rohs-certification",
  audit: "/services/audit-services",
  docs: "/services/technical-documentation",
};

export default function AdsServices() {
  const [tab, setTab] = useState<"all" | Tone>("all");
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SERVICES.filter((item) => {
      if (tab !== "all" && item.category !== tab) return false;
      if (!q) return true;
      return `${item.title} ${item.desc} ${item.keywords} ${item.categoryLabel}`
        .toLowerCase()
        .includes(q);
    });
  }, [tab, query]);

  const visible =
    tab === "all" && !query && !showAll ? filtered.slice(0, 8) : filtered;

  return (
    <section className={styles.svcCatalog} aria-labelledby="ads-services-heading">
      <div className={styles.svcInner}>
        <div className={styles.svcTop}>
          <div>
            <p className={styles.svcEyebrow}>
              <span aria-hidden="true" />
              Our services
            </p>
            <h2 id="ads-services-heading" className={styles.svcTitle}>
              Every approval and inspection, under <em>one roof</em>
            </h2>
          </div>
          <label className={styles.svcSearch}>
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
              <path
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                d="M11 5a6 6 0 1 1 0 12 6 6 0 0 1 0-12Zm10 16-4.3-4.3"
              />
            </svg>
            <input
              type="search"
              placeholder="Search, e.g. EPR, wireless, audit"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
        </div>

        <div className={styles.svcTabs} role="tablist" aria-label="Service categories">
          <button
            type="button"
            className={tab === "all" ? `${styles.svcTab} ${styles.svcTabOn}` : styles.svcTab}
            onClick={() => {
              setTab("all");
              setShowAll(false);
            }}
          >
            All services <span>{SERVICES.length}</span>
          </button>
          {(Object.keys(CAT_META) as Tone[]).map((key) => (
            <button
              key={key}
              type="button"
              className={tab === key ? `${styles.svcTab} ${styles.svcTabOn}` : styles.svcTab}
              onClick={() => {
                setTab(key);
                setShowAll(true);
              }}
            >
              {CAT_META[key].label} <span>{CAT_META[key].count}</span>
            </button>
          ))}
        </div>

        <div className={styles.svcGrid}>
          {visible.map((item) => (
            <article key={item.id} className={styles.svcCard} data-tone={item.category}>
              <div className={styles.svcCardHead}>
                <span className={styles.svcIcon}>
                  {item.icon ? (
                    <Image src={item.icon} alt="" fill sizes="44px" />
                  ) : (
                    <b>{item.badge}</b>
                  )}
                </span>
                <span className={styles.svcCat}>{item.categoryLabel}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              <Link href={SERVICE_HREF[item.id] ?? "/services"} className={styles.svcLearn}>
                Learn more
                <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>

        {tab === "all" && !query && !showAll ? (
          <div className={styles.svcMoreWrap}>
            <button type="button" className={styles.svcMore} onClick={() => setShowAll(true)}>
              View all {SERVICES.length} services
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
