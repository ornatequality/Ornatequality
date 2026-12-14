import React from "react";
import Image, { type StaticImageData } from "next/image";
import { playfair } from "@/lib/fonts";
import styles from "@/styles/ads.module.css";
import vc from "@/styles/valuedClients.module.css";

import adani from "@/assests/clientbrandlogo/adani.png";
import aiwa from "@/assests/clientbrandlogo/aiwa.png";
import amazonBasics from "@/assests/clientbrandlogo/amazon-basics.png";
import bpl from "@/assests/clientbrandlogo/bpl.png";
import clarion from "@/assests/clientbrandlogo/clarion.png";
import croma from "@/assests/clientbrandlogo/croma.png";
import datamini from "@/assests/clientbrandlogo/datamini.png";
import dishTv from "@/assests/clientbrandlogo/dish-tv.png";
import ekka from "@/assests/clientbrandlogo/ekka.png";
import eson from "@/assests/clientbrandlogo/eson.png";
import flipkart from "@/assests/clientbrandlogo/flipkart.png";
import haier from "@/assests/clientbrandlogo/haier.png";
import hitachi from "@/assests/clientbrandlogo/hitachi.png";
import homified from "@/assests/clientbrandlogo/homified.png";
import hyundai from "@/assests/clientbrandlogo/hyundai.png";
import ibell from "@/assests/clientbrandlogo/ibell.png";
import intex from "@/assests/clientbrandlogo/intex.png";
import itel from "@/assests/clientbrandlogo/itel.png";
import koryo from "@/assests/clientbrandlogo/koryo.png";
import kreo from "@/assests/clientbrandlogo/kreo.png";
import ks from "@/assests/clientbrandlogo/ks.png";
import lloyd from "@/assests/clientbrandlogo/lloyd.png";
import midea from "@/assests/clientbrandlogo/midea.png";
import motorola from "@/assests/clientbrandlogo/motorola.png";
import nokia from "@/assests/clientbrandlogo/nokia.png";
import rapoo from "@/assests/clientbrandlogo/rapoo.png";
import realme from "@/assests/clientbrandlogo/realme.png";
import sansui from "@/assests/clientbrandlogo/sansui.png";
import siemens from "@/assests/clientbrandlogo/siemens.png";
import tSeries from "@/assests/clientbrandlogo/t-series.png";
import toshiba from "@/assests/clientbrandlogo/toshiba.png";
import veira from "@/assests/clientbrandlogo/veira.png";
import videotex from "@/assests/clientbrandlogo/videotex.png";
import westway from "@/assests/clientbrandlogo/westway.png";
import worldcoin from "@/assests/clientbrandlogo/worldcoin.png";

type Brand = { id: string; name: string; src: StaticImageData };

const ROW_ONE: Brand[] = [
  { id: "flipkart", name: "Flipkart", src: flipkart },
  { id: "hitachi", name: "Hitachi", src: hitachi },
  { id: "intex", name: "Intex", src: intex },
  { id: "koryo", name: "Koryo", src: koryo },
  { id: "ks", name: "KS", src: ks },
  { id: "midea", name: "Midea", src: midea },
  { id: "nokia", name: "Nokia", src: nokia },
  { id: "realme", name: "realme", src: realme },
  { id: "adani", name: "Adani", src: adani },
  { id: "amazon-basics", name: "Amazon Basics", src: amazonBasics },
  { id: "hyundai", name: "Hyundai", src: hyundai },
  { id: "aiwa", name: "Aiwa", src: aiwa },
  { id: "bpl", name: "BPL", src: bpl },
  { id: "clarion", name: "Clarion", src: clarion },
  { id: "croma", name: "Croma", src: croma },
  { id: "datamini", name: "Datamini", src: datamini },
  { id: "dish-tv", name: "Dish TV", src: dishTv },
  { id: "ekka", name: "Ekka", src: ekka },
];

const ROW_TWO: Brand[] = [
  { id: "eson", name: "Eson", src: eson },
  { id: "haier", name: "Haier", src: haier },
  { id: "homified", name: "Homified", src: homified },
  { id: "ibell", name: "iBELL", src: ibell },
  { id: "itel", name: "itel", src: itel },
  { id: "kreo", name: "Kreo", src: kreo },
  { id: "lloyd", name: "Lloyd", src: lloyd },
  { id: "motorola", name: "Motorola", src: motorola },
  { id: "rapoo", name: "Rapoo", src: rapoo },
  { id: "sansui", name: "Sansui", src: sansui },
  { id: "siemens", name: "Siemens", src: siemens },
  { id: "toshiba", name: "Toshiba", src: toshiba },
  { id: "t-series", name: "T-Series", src: tSeries },
  { id: "veira", name: "Veira", src: veira },
  { id: "videotex", name: "Videotex", src: videotex },
  { id: "westway", name: "Westway", src: westway },
  { id: "worldcoin", name: "Worldcoin", src: worldcoin },
];

function BrandTrack({
  brands,
  stripId,
  reverse,
}: {
  brands: Brand[];
  stripId: string;
  reverse?: boolean;
}) {
  const loop = [...brands, ...brands];

  return (
    <div className={styles.brandRow} data-reverse={reverse ? "true" : undefined}>
      <div className={reverse ? styles.brandTrackReverse : styles.brandTrack}>
        {loop.map((brand, index) => (
          <div
            key={`${stripId}-${brand.id}-${index}`}
            className={styles.brandCard}
            aria-hidden={index >= brands.length ? true : undefined}
          >
            <span className={styles.brandLogo}>
              <Image
                src={brand.src}
                alt={index >= brands.length ? "" : brand.name}
                fill
                sizes="120px"
                quality={80}
              />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function AdsBrandMarquee({
  variant = "ads",
}: {
  variant?: "ads" | "home" | "leaders";
}) {
  const isHome = variant === "home";
  const isLeaders = variant === "leaders";
  const allBrands = [...ROW_ONE, ...ROW_TWO];

  return (
    <section
      className={
        isLeaders
          ? `${styles.brandStrip} ${styles.brandLeaders}`
          : isHome
            ? `${styles.brandStrip} ${styles.brandStripHome}`
            : styles.brandStrip
      }
      aria-labelledby={
        isLeaders ? "home-leaders-heading" : isHome ? "home-brands-heading" : "ads-brands-heading"
      }
    >
      {isLeaders ? (
        <div className={styles.brandLeadersHead}>
          <p className={styles.brandLeadersBadge}>
            <span aria-hidden="true" />
            35+ brands work with us
          </p>
          <h2 id="home-leaders-heading" className={styles.brandLeadersTitle} data-home-display-heading="">
            Trusted by <em>industry leaders</em> across India
          </h2>
          <p className={styles.brandLeadersSub}>
            Manufacturers, importers and e-commerce sellers who get their approvals through Ornate.
          </p>
        </div>
      ) : isHome ? (
        <div className={vc.container}>
          <div className={vc.headingBlock}>
            <h2
              id="home-brands-heading"
              className={`${vc.heading} ${playfair.className}`}
              data-valued-clients-heading=""
            >
              Our Valued Clients
            </h2>
            <div className={vc.headingUnderline} aria-hidden="true" />
            <p className={vc.subheading}>
              Trusted by leading brands and organizations across multiple industries for reliable
              certification, compliance, and end-to-end regulatory support.
            </p>
          </div>
        </div>
      ) : (
        <h2 id="ads-brands-heading" className={styles.brandHeading} data-ads-brand-heading="">
          <span className={styles.brandHeadingLine} aria-hidden="true" />
          Trusted by <strong>manufacturers and brands</strong> across India
          <span className={styles.brandHeadingLine} aria-hidden="true" />
        </h2>
      )}

      {isLeaders ? (
        <BrandTrack brands={allBrands} stripId="leaders" />
      ) : (
        <div className={isHome ? styles.brandHomeTracks : undefined}>
          <BrandTrack brands={ROW_ONE} stripId="r1" />
          <BrandTrack brands={ROW_TWO} stripId="r2" reverse />
        </div>
      )}
    </section>
  );
}
