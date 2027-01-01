"use client";

import { useState } from "react";
import { process as stages, quality, reasons } from "@/data/site";
import { approach } from "@/data/about-page.json";
import styles from "@/styles/about-page.module.css";

const topics = [
  { label: approach.process, items: stages },
  { label: approach.quality, items: quality },
  { label: approach.reasons, items: reasons },
];

export function AboutApproach() {
  const [active, setActive] = useState(0);
  const topic = topics[active];
  return (
    <section className={styles.approach} aria-labelledby="approach-heading">
      <div className={`container ${styles.inner}`}>
        <span className={styles.label}>{approach.label}</span>
        <h2 id="approach-heading">{approach.title} <em>{approach.emphasis}</em></h2>
        <div className={styles.controls} role="group" aria-labelledby="approach-heading">
          {topics.map(({ label }, i) => (
            <button key={label} type="button" aria-pressed={active === i}
              aria-controls="about-topic" onClick={() => setActive(i)}>
              {label}
            </button>
          ))}
        </div>
        <div id="about-topic" aria-live="polite">
          <ol className={styles.steps} key={topic.label} aria-label={topic.label}>
            {topic.items.map((item, i) => (
              <li key={item.title}>
                <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
