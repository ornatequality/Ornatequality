import React from "react";
import Image, { type StaticImageData } from "next/image";
import styles from "@/styles/ads.module.css";
import beeWork from "@/assests/ornatelogo/team-bee.jpg";
import clientSite from "@/assests/ornatelogo/team.jpeg";
import samples from "@/assests/ornatelogo/samples-room.jpg";
import officeView from "@/assests/ornatelogo/office-view.jpg";
import clientGroup from "@/assests/ornatelogo/client-group.jpg";
import crsWork from "@/assests/ornatelogo/team-crs.jpg";
import officeReal from "@/assests/ornatelogo/office-real.jpg";

type Shot = {
  src: StaticImageData;
  alt: string;
  tag: string;
  caption: string;
  area: string;
};

const SHOTS: Shot[] = [
  {
    src: beeWork,
    alt: "BEE registration team at work in Noida",
    tag: "BEE",
    caption: "bee operations team",
    area: "bee",
  },
  {
    src: clientSite,
    alt: "Ornate team on site with a client",
    tag: "Client",
    caption: "on site visit inspection",
    area: "client",
  },
  {
    src: samples,
    alt: "Product samples received for testing",
    tag: "Testing",
    caption: "Samples received for testing",
    area: "samples",
  },
  {
    src: officeView,
    alt: "Ornate Quality office in Noida",
    tag: "Office",
    caption: "Our office, Noida",
    area: "office",
  },
  {
    src: clientGroup,
    alt: "Meeting a client team at their factory",
    tag: "Client",
    caption: "client meeting at their factory",
    area: "group",
  },
  {
    src: crsWork,
    alt: "BIS CRS team at work",
    tag: "CRS",
    caption: "Our CRS team at work",
    area: "crs",
  },
  {
    src: officeReal,
    alt: "View from Sector 94, Noida office",
    tag: "Noida",
    caption: "Sector 94, Noida",
    area: "noida",
  },
];

export default function AdsInsideOrnate({
  bookHref = "#consultation-form",
}: {
  bookHref?: string;
}) {
  return (
    <section className={styles.inside} aria-labelledby="ads-inside-heading">
      <div className={styles.insideInner}>
        <p className={styles.insideEyebrow}>
          <span aria-hidden="true" />
          Inside Ornate
        </p>
        <h2 id="ads-inside-heading" className={styles.insideTitle} data-home-display-heading="">
          Real team, real samples, real client visits
        </h2>
        <p className={styles.insideLead}>
          Every application here is handled by people you can meet: our registration teams in Noida,
          the samples we receive for testing, and our visits to client factories.
        </p>

        <div className={styles.insideGrid}>
          {SHOTS.map((shot) => (
            <figure key={shot.area} className={styles.insideShot} data-area={shot.area}>
              <Image src={shot.src} alt={shot.alt} fill sizes="(max-width: 900px) 100vw, 50vw" />
              <figcaption>
                <strong>{shot.tag}</strong>
                <span>{shot.caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className={styles.insideVisit}>
          <div>
            <b>Visit our office</b>
            <p>Office 1726, Astralis Tower, Sector 94, Noida, Uttar Pradesh</p>
          </div>
          <div className={styles.insideVisitActions}>
            <a className={styles.insideBook} href={bookHref}>
              Book a Meeting
            </a>
            <a className={styles.insideCall} href="tel:+918800013897">
              Call 88000 13897
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
