import Image from "next/image";
import { playfair } from "@/lib/fonts";
import styles from "@/styles/teamOnGround.module.css";
import teamImg from "@/assests/team.png";
import teamsImg from "@/assests/teams.png";

const CHECKS = [
  "Audit and inspection preparation meetings",
  "Technical visits with factory and quality teams",
  "Support for manufacturers and importers in India and overseas",
] as const;

const PILLS = [
  "Inspection meeting support",
  "Client communication",
  "Technical coordination",
  "Professional representation",
] as const;

function CheckIcon() {
  return (
    <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
      <circle cx="10" cy="10" r="10" fill="#dcfce7" />
      <path
        d="M6.2 10.3 8.6 12.7 13.8 7.4"
        fill="none"
        stroke="#16a34a"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function TeamOnGroundSection() {
  return (
    <section className={styles.section} aria-labelledby="team-on-ground-heading">
      <div className={styles.wrap}>
        <p className={styles.eyebrow}>Team credibility and inspection coordination</p>
        <h2 id="team-on-ground-heading" className={`${styles.title} ${playfair.className}`}>
          Real meetings, overseas interactions and a
          <br />
          technical team on the ground
        </h2>
        <p className={styles.subtitle}>
          Ornate Quality is not a consultancy on paper. Our team sits in technical
          discussions, attends inspections and coordinates directly with manufacturers,
          importers and their factory staff.
        </p>

        <div className={styles.grid}>
          <article className={styles.card}>
            <div className={styles.imageWide}>
              <Image
                src={teamImg}
                alt="Ornate Quality team meeting factory staff in a technical discussion"
                fill
                sizes="(max-width: 900px) 92vw, 640px"
                quality={82}
              />
            </div>
            <div className={styles.body}>
              <p className={styles.kicker}>International team meeting</p>
              <h3 className={styles.cardTitle}>
                Working alongside your factory team, in India and abroad
              </h3>
              <p className={styles.cardText}>
                From audit-preparation meetings to technical visits, we work in the room
                with your quality and production teams.
              </p>
              <ul className={styles.checks}>
                {CHECKS.map((item) => (
                  <li key={item}>
                    <CheckIcon />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>

          <article className={styles.card}>
            <div className={styles.imageTall}>
              <Image
                src={teamsImg}
                alt="Ornate Quality consultants coordinating with a factory team"
                fill
                sizes="(max-width: 900px) 92vw, 480px"
                quality={82}
              />
            </div>
            <div className={styles.body}>
              <p className={styles.kicker}>Client coordination</p>
              <h3 className={styles.cardTitle}>
                Professional coordination and on-ground support
              </h3>
              <p className={styles.cardText}>
                Meetings, consultations and technical coordination with every
                stakeholder, so nothing stalls between your factory, the lab and BIS.
              </p>
              <div className={styles.pills}>
                {PILLS.map((item) => (
                  <span key={item} className={styles.pill}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
