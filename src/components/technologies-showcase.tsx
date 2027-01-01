"use client";

import {
  BrainCircuit,
  Cloud,
  Database,
  Globe,
  Network,
  Server,
  Smartphone,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { technologies, marqueeRowA, marqueeRowB, marqueeRowC } from "@/data/site";
import styles from "@/styles/technologies.module.css";

const categoryIcons: Record<string, LucideIcon> = { BrainCircuit, Globe, Server, Smartphone, Database, Cloud, Network };

export function TechnologiesShowcase() {
  return (
    <div className={styles.showcase}>
      {/* Compact pillar overview strip */}
      <div className={styles.pillarStrip} aria-label="Core technology disciplines">
        {technologies.map((tech, i) => {
          const Icon = categoryIcons[tech.icon] ?? Network;
          return (
            <div key={tech.title} className={styles.pillarChip}>
              <span className={styles.pillarIcon} aria-hidden="true">
                <Icon size={16} strokeWidth={2} />
              </span>
              <span className={styles.pillarNum}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className={styles.pillarName}>{tech.title}</span>
            </div>
          );
        })}
      </div>

      {/* Triple-row opposing continuous tech marquee */}
      <div className={styles.marqueeWrap} aria-label="Technologies we use">
        <div className={`${styles.marqueeTrack} ${styles.marqueeLeft}`}>
          {[...marqueeRowA, ...marqueeRowA].map((item, idx) => (
            <span key={`a-${idx}`} className={styles.marqueeItem}>
              <i aria-hidden="true" />
              {item}
            </span>
          ))}
        </div>
        <div className={`${styles.marqueeTrack} ${styles.marqueeRight}`}>
          {[...marqueeRowB, ...marqueeRowB].map((item, idx) => (
            <span key={`b-${idx}`} className={`${styles.marqueeItem} ${styles.marqueeItemAlt}`}>
              <i aria-hidden="true" />
              {item}
            </span>
          ))}
        </div>
        <div className={`${styles.marqueeTrack} ${styles.marqueeLeftSlow}`}>
          {[...marqueeRowC, ...marqueeRowC].map((item, idx) => (
            <span key={`c-${idx}`} className={styles.marqueeItem}>
              <i aria-hidden="true" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
