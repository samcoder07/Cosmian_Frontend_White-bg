"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  BrainCircuit,
  CheckCircle2,
  Code2,
  Handshake,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { reasons } from "@/data/site";
import styles from "./reasons.module.css";

const pillarMeta: { Icon: LucideIcon; label: string }[] = [
  { Icon: BrainCircuit, label: "Strategy" },
  { Icon: Code2, label: "Architecture" },
  { Icon: Sparkles, label: "Applied AI" },
  { Icon: ShieldCheck, label: "Security" },
  { Icon: Handshake, label: "Clarity" },
  { Icon: TrendingUp, label: "Scalability" },
];

const featuredProofs = [
  "Discovery-led roadmaps",
  "Measurable business outcomes",
  "Long-term product alignment",
];

export function ReasonsShowcase() {
  const gridRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = window.requestAnimationFrame(() => setVisible(true));
      return () => window.cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    e.currentTarget.style.setProperty("--mx", `${x}%`);
    e.currentTarget.style.setProperty("--my", `${y}%`);
  };

  const [first, ...rest] = reasons;
  const middle = rest.slice(0, 4);
  const last = rest[4];
  const FirstIcon = pillarMeta[0].Icon;
  const LastIcon = pillarMeta[5].Icon;

  return (
    <div
      ref={gridRef}
      className={styles.bento}
      data-visible={visible ? "true" : "false"}
    >
      {/* Featured dark-teal anchor card (01) */}
      <article
        className={`${styles.card} ${styles.featured}`}
        style={{ "--i": 0 } as React.CSSProperties}
        onPointerMove={handlePointerMove}
      >
        <div className={styles.cardTop}>
          <span className={styles.iconTile} aria-hidden="true">
            <FirstIcon size={23} strokeWidth={1.85} />
          </span>
          <span className={styles.index}>01</span>
        </div>
        <h3>{first.title}</h3>
        <p>{first.description}</p>
        <div className={styles.featuredProof}>
          {featuredProofs.map((proof) => (
            <span key={proof}>
              <CheckCircle2 size={15} aria-hidden="true" />
              {proof}
            </span>
          ))}
        </div>
      </article>

      {/* Cards 02 - 05 */}
      {middle.map((reason, idx) => {
        const metaIndex = idx + 1;
        const { Icon, label } = pillarMeta[metaIndex];
        const isMint = metaIndex === 2;

        return (
          <article
            key={reason.title}
            className={`${styles.card} ${isMint ? styles.tint : ""}`}
            style={{ "--i": metaIndex } as React.CSSProperties}
            onPointerMove={handlePointerMove}
          >
            <div className={styles.cardTop}>
              <span className={styles.iconTile} aria-hidden="true">
                <Icon size={21} strokeWidth={1.85} />
              </span>
              <span className={styles.index}>
                {String(metaIndex + 1).padStart(2, "0")}
              </span>
            </div>
            <h3>{reason.title}</h3>
            <p>{reason.description}</p>
            <span className={styles.pillarTag}>
              <i aria-hidden="true" />
              {label}
            </span>
          </article>
        );
      })}

      {/* Wide horizontal closing banner (06) */}
      {last && (
        <article
          className={`${styles.card} ${styles.wide}`}
          style={{ "--i": 5 } as React.CSSProperties}
          onPointerMove={handlePointerMove}
        >
          <div className={styles.wideLeft}>
            <span className={styles.iconTile} aria-hidden="true">
              <LastIcon size={23} strokeWidth={1.85} />
            </span>
            <div className={styles.wideCopy}>
              <span className={styles.pillarTag}>
                <i aria-hidden="true" />
                06 · {pillarMeta[5].label}
              </span>
              <h3>{last.title}</h3>
              <p>{last.description}</p>
            </div>
          </div>
          <Link href="/contact" className={styles.wideBtn}>
            Let&apos;s build together
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </article>
      )}
    </div>
  );
}
