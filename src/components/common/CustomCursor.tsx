"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import styles from "@/styles/customCursor.module.css";

const HOVER_SELECTOR =
  "a, button, [role='button'], input, textarea, select, label, summary, [data-cursor-hover]";

export default function CustomCursor() {
  const pathname = usePathname();
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (pathname?.startsWith("/admin") || pathname?.startsWith("/enquiries")) {
      return;
    }

    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine) return;

    const html = document.documentElement;
    html.classList.add("has-custom-cursor");

    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ring = { x: mouse.x, y: mouse.y };
    let hovering = false;
    let whatsapp = false;
    let clicking = false;
    let frame = 0;

    const applyHover = () => {
      const ringScale = clicking ? 0.85 : hovering ? 2.15 : 1;
      const dotScale = clicking ? 0.7 : hovering ? 0.45 : 1;
      if (ringRef.current) {
        ringRef.current.style.setProperty("--cursor-scale", String(ringScale));
      }
      if (dotRef.current) {
        dotRef.current.style.setProperty("--cursor-scale", String(dotScale));
      }
    };

    const onMove = (event: MouseEvent) => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
      html.classList.add("cursor-on");
      const target = event.target;
      const el = target instanceof Element ? target : null;
      const nextHover = Boolean(el?.closest(HOVER_SELECTOR));
      const nextWhatsapp = Boolean(
        el?.closest('a[href*="wa.me"], a[href*="whatsapp"], [data-cursor="whatsapp"]'),
      );
      if (nextHover !== hovering) {
        hovering = nextHover;
        applyHover();
      }
      if (nextWhatsapp !== whatsapp) {
        whatsapp = nextWhatsapp;
        html.classList.toggle("cursor-whatsapp", whatsapp);
      }
    };

    const onLeave = () => html.classList.remove("cursor-on");
    const onDown = () => {
      clicking = true;
      applyHover();
    };
    const onUp = () => {
      clicking = false;
      applyHover();
    };

    const tick = () => {
      ring.x += (mouse.x - ring.x) * 0.18;
      ring.y += (mouse.y - ring.y) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0)`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0)`;
      }
      frame = requestAnimationFrame(tick);
    };

    document.addEventListener("mousemove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("mouseup", onUp);
    frame = requestAnimationFrame(tick);

    return () => {
      html.classList.remove("has-custom-cursor", "cursor-on", "cursor-whatsapp");
      cancelAnimationFrame(frame);
      document.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("mouseup", onUp);
    };
  }, [pathname]);

  return (
    <>
      <div ref={ringRef} className={styles.ring} aria-hidden="true">
        <span className={styles.ringInner} />
      </div>
      <div ref={dotRef} className={styles.dot} aria-hidden="true">
        <span className={styles.dotInner} />
      </div>
    </>
  );
}
