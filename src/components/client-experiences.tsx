"use client";

import type { LucideIcon } from "lucide-react";
import { commitments } from "@/data/site";
import { useState } from "react";
import { Handshake, MessagesSquare, Rocket } from "lucide-react";
import styles from "@/styles/client-experiences.module.css";

const icons: Record<string, LucideIcon> = { Handshake, MessagesSquare, Rocket };

export function TestimonialsSection() {
  const [active, setActive] = useState(0);

  return (
    <section className={styles.section} aria-labelledby="experiences-title">
      {["left", "right"].map((side) => (
        <svg key={side} className={styles.orbit} viewBox="-200 -200 400 400" aria-hidden="true">
          <g>
            {Array.from({ length: 36 }, (_, i) => (
              <ellipse key={i} rx="184" ry="96" transform={`rotate(${i * 3})`} />
            ))}
          </g>
        </svg>
      ))}
      <div className={`container ${styles.content}`}>
        <span className={styles.label}>Client experiences</span>
        <h2 id="experiences-title">What to expect <em>from Cosmian.</em></h2>
        <div className={styles.statements} aria-live="polite" aria-atomic="true">
          {commitments.map(({ title, text }, index) => (
            <p key={title} aria-hidden={active !== index}>{text}</p>
          ))}
        </div>
        <div className={styles.controls} role="group" aria-label="Our commitments">
          {commitments.map(({ title, icon }, index) => {
            const Icon = icons[icon] ?? Handshake;
            return (
              <button
                key={title}
                type="button"
                aria-pressed={active === index}
                onClick={() => setActive(index)}
              >
                <Icon size={19} aria-hidden="true" />
                {title}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
