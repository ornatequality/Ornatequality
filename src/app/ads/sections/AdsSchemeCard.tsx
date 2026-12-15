import Image, { type StaticImageData } from "next/image";
import styles from "@/styles/ads.module.css";

type Align = "left" | "center" | "right";

export default function AdsSchemeCard({
  logo,
  logoAlt,
  title,
  meta,
  text,
  align = "center",
}: {
  logo: StaticImageData;
  logoAlt: string;
  title: string;
  meta?: string;
  text: string;
  align?: Align;
}) {
  const alignClass =
    align === "left"
      ? styles.schemeAlignLeft
      : align === "right"
        ? styles.schemeAlignRight
        : styles.schemeAlignCenter;

  return (
    <article className={`${styles.eprStreamCard} ${styles.schemeCard} ${alignClass}`}>
      <div className={styles.schemeLogo}>
        <Image src={logo} alt={logoAlt} fill sizes="80px" className={styles.schemeLogoImg} />
      </div>
      <strong>{title}</strong>
      {meta ? <span>{meta}</span> : null}
      <p>{text}</p>
    </article>
  );
}