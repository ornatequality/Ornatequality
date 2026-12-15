import React from "react";
import Image, { type StaticImageData } from "next/image";
import { inter, playfair } from "@/lib/fonts";
import styles from "@/styles/aboutV2.module.css";

import bisLogo from "@/assests/serviceslogo/bis.webp";
import isiLogo from "@/assests/serviceslogo/isi.webp";
import fmcsLogo from "@/assests/serviceslogo/fmcs.webp";
import beeLogo from "@/assests/serviceslogo/bee.webp";
import eprLogo from "@/assests/serviceslogo/epr.webp";
import wpcLogo from "@/assests/certi-img/wpc.webp";
import tecLogo from "@/assests/serviceslogo/tec.webp";
import lmpcLogo from "@/assests/serviceslogo/lmpc.webp";
import isoLogo from "@/assests/serviceslogo/iso.webp";
import ceLogo from "@/assests/serviceslogo/ce.webp";
import fssaiLogo from "@/assests/serviceslogo/fssai.webp";
import nablLogo from "@/assests/serviceslogo/nabl.webp";
import gemLogo from "@/assests/serviceslogo/gem.webp";
import iecLogo from "@/assests/serviceslogo/iec.webp";
import pesoLogo from "@/assests/serviceslogo/peso.webp";
import rohsLogo from "@/assests/serviceslogo/rohs.webp";
import trademarkLogo from "@/assests/certi-img/trademark.webp";
import msmeLogo from "@/assests/certi-img/msmp.webp";

const logos: Array<{ label: string; src: StaticImageData }> = [
  { label: "BIS", src: bisLogo },
  { label: "ISI", src: isiLogo },
  { label: "FMCS", src: fmcsLogo },
  { label: "BEE", src: beeLogo },
  { label: "EPR", src: eprLogo },
  { label: "WPC", src: wpcLogo },
  { label: "TEC", src: tecLogo },
  { label: "LMPC", src: lmpcLogo },
  { label: "ISO", src: isoLogo },
  { label: "CE", src: ceLogo },
  { label: "FSSAI", src: fssaiLogo },
  { label: "NABL", src: nablLogo },
  { label: "MSME", src: msmeLogo },
  { label: "GeM", src: gemLogo },
  { label: "IEC", src: iecLogo },
  { label: "PESO", src: pesoLogo },
  { label: "RoHS", src: rohsLogo },
  { label: "Trademark", src: trademarkLogo },
];

function LogoCell({
  l,
  clone,
}: {
  l: (typeof logos)[number];
  clone: boolean;
}) {
  return (
    <div
      className={styles.logoItem}
      role="listitem"
      aria-label={l.label}
      {...(clone ? { "aria-hidden": true as const } : {})}
    >
      <div className={styles.logoImgWrap} aria-hidden="true">
        <Image src={l.src} alt="" fill sizes="180px" className={styles.logoImg} />
      </div>
      <div className={styles.logoLabel}>{l.label}</div>
    </div>
  );
}

export function CertificationsAndAssociations() {
  return (
    <section className={`${styles.certBand} ${inter.className}`} aria-label="Our certifications and associations">
      <div className={styles.container}>
        <div className={styles.certHead}>
          <div className={styles.certKicker}>Certifications</div>
          <h2 className={`${styles.certHeading} ${playfair.className}`}>
            Our certifications &amp; associations
          </h2>
        </div>

        <div className={styles.certMarqueeWrap}>
          <div className={styles.certMarqueeTrack} role="list" aria-label="Certification logos">
            {logos.map((l, idx) => (
              <LogoCell key={`a-${l.label}-${idx}`} l={l} clone={false} />
            ))}
            {logos.map((l, idx) => (
              <LogoCell key={`b-${l.label}-${idx}`} l={l} clone />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
