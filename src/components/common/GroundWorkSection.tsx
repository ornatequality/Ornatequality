import Image, { type StaticImageData } from "next/image";
import { playfair } from "@/lib/fonts";
import styles from "@/styles/groundWork.module.css";
import factoryImg from "@/assests/industry.jpeg";
import productImg from "@/assests/inspection.jpeg";
import consultImg from "@/assests/man.webp";

type Card = {
  image: StaticImageData;
  imageAlt: string;
  kicker: string;
  title: string;
  text: string;
};

const CARDS: Card[] = [
  {
    image: factoryImg,
    imageAlt: "Factory production line walkthrough",
    kicker: "Manufacturing environment",
    title: "Factory process visibility",
    text: "We walk your production line the way a BIS officer will, so records, in-house testing and process controls are ready before the inspection.",
  },
  {
    image: productImg,
    imageAlt: "On-product inspection of an appliance label and marking",
    kicker: "Inspection and verification",
    title: "On-product inspection support",
    text: "Hands-on checks of labels, markings and measurements on the actual product, so the Standard Mark and registration details are right before goods ship.",
  },
  {
    image: consultImg,
    imageAlt: "Consultant coordinating BIS documentation and lab updates",
    kicker: "Consultation and coordination",
    title: "Expert guidance from first call to grant",
    text: "One consultant handles your documents, lab updates and BIS queries, and keeps you informed at every stage.",
  },
];

type GroundWorkSectionProps = {
  id?: string;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
};

export default function GroundWorkSection({
  id = "ground-work-heading",
  eyebrow = "On the ground with you",
  title = "Real factory, product and client work, not paperwork alone",
  subtitle = "BIS approval depends on what happens in your factory and on your product label. Our team is there for both.",
}: GroundWorkSectionProps) {
  return (
    <section className={styles.section} aria-labelledby={id}>
      <div className={styles.wrap}>
        <p className={styles.eyebrow}>{eyebrow}</p>
        <h2 id={id} className={`${styles.title} ${playfair.className}`}>
          {title.includes(",") ? (
            <>
              {title.slice(0, title.lastIndexOf(",") + 1)}
              <br />
              {title.slice(title.lastIndexOf(",") + 1).trim()}
            </>
          ) : (
            title
          )}
        </h2>
        <p className={styles.subtitle}>{subtitle}</p>
        <div className={styles.grid}>
          {CARDS.map((card) => (
            <article key={card.title} className={styles.card}>
              <div className={styles.imageWrap}>
                <Image
                  src={card.image}
                  alt={card.imageAlt}
                  fill
                  sizes="(max-width: 900px) 92vw, 380px"
                  quality={80}
                />
              </div>
              <div className={styles.body}>
                <p className={styles.kicker}>{card.kicker}</p>
                <h3 className={styles.cardTitle}>{card.title}</h3>
                <p className={styles.cardText}>{card.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
