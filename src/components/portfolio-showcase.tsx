"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { portfolio } from "@/data/site";
import styles from "@/styles/portfolio.module.css";

export function PortfolioGrid({ showLinks = true }: { showLinks?: boolean }) {
  const listRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = listRef.current;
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
      { threshold: 0.04, rootMargin: "0px 0px -20px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={listRef}
      className={styles.list}
      data-visible={visible ? "true" : "false"}
    >
      {portfolio.map((project, i) => (
        <article
          id={`project-${i + 1}`}
          key={project.title}
          className={styles.row}
          style={{ "--i": i } as React.CSSProperties}
        >
          <Link
            href={`/portfolio#project-${i + 1}`}
            className={styles.media}
            aria-label={`View ${project.title} case study`}
          >
            <Image
              src={project.image}
              alt={`${project.title} — ${project.category}`}
              fill
              sizes="(max-width: 960px) 92vw, 480px"
              priority={i < 2}
            />
          </Link>

          <div className={styles.copy}>
            <div className={styles.meta}>
              <span className={styles.index}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className={styles.dividerLine} aria-hidden="true" />
              <span className={styles.tag}>{project.tag}</span>
            </div>

            <h3>{project.title}</h3>
            <p className={styles.subtitle}>{project.category}</p>
            <p className={styles.description}>{project.description}</p>

            {project.capabilities.length > 0 && (
              <ul className={styles.scopeList}>
                {project.capabilities.map((cap) => (
                  <li key={cap}>{cap}</li>
                ))}
              </ul>
            )}

            {project.technologies && (
              <p className={styles.stack}>
                <strong>Focus:</strong> {project.technologies}
              </p>
            )}

            {showLinks && (
              <Link href={`/portfolio#project-${i + 1}`} className={styles.link}>
                View project details
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
