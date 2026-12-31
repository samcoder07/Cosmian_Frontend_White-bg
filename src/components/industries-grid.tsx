"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { industries } from "@/data/site";
import styles from "./industries.module.css";

const industryImages: Record<string, string> = {
  heart: "/assets/industries/industry-healthcare.webp",
  bank: "/assets/industries/industry-fintech.webp",
  book: "/assets/industries/industry-education.webp",
  bag: "/assets/industries/industry-ecommerce.webp",
  building: "/assets/industries/industry-realestate.webp",
  users: "/assets/industries/industry-hrms.webp",
  play: "/assets/industries/industry-media.webp",
  layers: "/assets/industries/industry-enterprise.webp",
};

export function IndustriesGrid() {
  const [active, setActive] = useState(0);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = industries.length - 1;
    const next = {
      ArrowRight: (index + 1) % industries.length,
      ArrowDown: (index + 1) % industries.length,
      ArrowLeft: (index + last) % industries.length,
      ArrowUp: (index + last) % industries.length,
      Home: 0,
      End: last,
    }[e.key];

    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    document.getElementById(`industry-panel-btn-${next}`)?.focus();
  };

  return (
    <div className={styles.accordion} role="tablist" aria-label="Industries we serve">
      {industries.map((item, i) => {
        const isActive = active === i;
        const imageSrc = industryImages[item.icon] ?? "/assets/industries/industry-enterprise.webp";

        return (
          <div
            key={item.title}
            className={`${styles.panel} ${isActive ? styles.active : ""}`}
            onMouseEnter={() => setActive(i)}
          >
            <button
              id={`industry-panel-btn-${i}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`industry-panel-content-${i}`}
              aria-label={item.title}
              className={styles.trigger}
              onClick={() => setActive(i)}
              onFocus={() => setActive(i)}
              onKeyDown={(e) => handleKeyDown(e, i)}
              tabIndex={isActive ? 0 : -1}
            />

            <div className={styles.media} aria-hidden="true">
              <Image
                src={imageSrc}
                alt=""
                fill
                sizes="(max-width: 1020px) 94vw, 48vw"
                priority={i === 0}
              />
            </div>

            <div className={styles.verticalTitle} aria-hidden="true">
              <span>{item.title}</span>
            </div>

            <div
              id={`industry-panel-content-${i}`}
              role="tabpanel"
              aria-labelledby={`industry-panel-btn-${i}`}
              className={styles.content}
            >
              <div className={styles.detailRow}>
                <span className={styles.circleIndex} aria-hidden="true">
                  {i + 1}
                </span>
                <p className={styles.description}>{item.description}</p>
              </div>
              <Link
                href={`/industries#industry-${i + 1}`}
                className={styles.exploreLink}
                tabIndex={isActive ? 0 : -1}
              >
                Explore sector
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        );
      })}
    </div>
  );
}
