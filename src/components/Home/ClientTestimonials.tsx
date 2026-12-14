"use client";

import React, { useState } from "react";
import { playfair } from "@/lib/fonts";
import { CLIENT_TESTIMONIALS } from "@/data/clientTestimonials";
import styles from "@/styles/clientTestimonials.module.css";

type ClientTestimonialsProps = {
  headingId?: string;
  variant?: "home" | "landing";
};

const GOOGLE_REVIEWS_HREF =
  "https://www.google.com/maps/place/Supertech+Astralis/@28.5510933,77.3245904,17z/data=!3m1!4b1!4m6!3m5!1s0x390ce5ce975fb079:0xe10ea4df9cc7fa68!8m2!3d28.5510933!4d77.3245904!16s%2Fg%2F11gk7j2v35";

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function Stars({ className }: { className?: string }) {
  return (
    <div className={className} aria-label="5 out of 5 stars">
      ★★★★★
    </div>
  );
}

export default function ClientTestimonials({
  headingId,
  variant = "landing",
}: ClientTestimonialsProps) {
  const resolvedHeadingId = headingId ?? "client-testimonials-heading";
  const [index, setIndex] = useState(0);
  const total = CLIENT_TESTIMONIALS.length;
  const current = CLIENT_TESTIMONIALS[index];

  if (variant === "home") {
    return (
      <section className={`${styles.section} ${styles.reviews}`} aria-labelledby={resolvedHeadingId}>
        <div className={styles.container}>
          <div className={styles.reviewsTop}>
            <div>
              <p className={styles.kicker}>Client reviews</p>
              <h2 id={resolvedHeadingId} className={styles.reviewsHeading} data-home-display-heading="">
                What Clients Say About
                <br />
                <em>Ornate</em> Quality Services
                <span className={styles.reviewsUnderline} aria-hidden="true" />
              </h2>
            </div>
            <p className={styles.reviewsIntro}>
              Reviews from manufacturers and importers we have worked with.
            </p>
          </div>

          <div className={styles.reviewsGrid}>
            <article className={styles.googleCard}>
              <p className={styles.googleBrand}>
                <span className={styles.googleG} aria-hidden="true">
                  G
                </span>
                Google reviews
              </p>
              <h3>Rated by our clients on Google</h3>
              <Stars className={styles.googleStars} />
              <p className={styles.googleMeta}>
                Average rating and review count:
                <span>ADD FROM GOOGLE</span>
              </p>
              <a
                className={styles.googleCta}
                href={GOOGLE_REVIEWS_HREF}
                target="_blank"
                rel="noopener noreferrer"
              >
                Read all reviews
              </a>
            </article>

            <article className={styles.reviewSlide}>
              <div className={styles.reviewSlideHead}>
                <Stars className={styles.slideStars} />
                <span className={styles.quoteMark} aria-hidden="true">
                  ”
                </span>
              </div>
              <p className={styles.slideQuote}>{current.quote}</p>
              <div className={styles.slideAuthor}>
                <span className={styles.avatar} aria-hidden="true">
                  {initials(current.name)}
                </span>
                <div>
                  <strong>{current.name}</strong>
                  <em>✓ Verified Client</em>
                </div>
              </div>
            </article>
          </div>

          <div className={styles.pager}>
            <button
              type="button"
              className={styles.pagerBtn}
              aria-label="Previous review"
              onClick={() => setIndex((i) => (i - 1 + total) % total)}
            >
              ‹
            </button>
            <button
              type="button"
              className={styles.pagerBtn}
              aria-label="Next review"
              onClick={() => setIndex((i) => (i + 1) % total)}
            >
              ›
            </button>
            <div className={styles.progress} aria-hidden="true">
              <i style={{ width: `${((index + 1) / total) * 100}%` }} />
            </div>
            <span>
              {index + 1} / {total}
            </span>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.section} aria-labelledby={resolvedHeadingId}>
      <div className={styles.container}>
        <h2 id={resolvedHeadingId} className={`${styles.heading} ${playfair.className}`}>
          What Our Clients Say
        </h2>
        <div className={styles.underline} aria-hidden="true" />

        <div className={styles.grid} role="list">
          {CLIENT_TESTIMONIALS.map(({ quote, name, role }) => (
            <article key={name} className={styles.card} role="listitem">
              <Stars className={styles.stars} />
              <p className={styles.quote}>&ldquo;{quote}&rdquo;</p>
              <div className={styles.author}>
                <div className={styles.name}>{name}</div>
                <div className={styles.role}>{role}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
