"use client";

import { useEffect, useState } from "react";
import { ArrowDownRight } from "lucide-react";
import styles from "@/styles/solutions.module.css";

export function SolutionIndex({ label, names }: { label: string; names: string[] }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const sections = names.map((_, i) => document.getElementById(`solution-${i + 1}`));
    const update = () => {
      const marker = Math.min(320, Math.max(150, window.innerHeight * 0.32));
      let current = 0;
      sections.forEach((section, index) => {
        if (section && section.getBoundingClientRect().top <= marker) current = index;
      });
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [names]);

  return (
    <nav className={styles.index} aria-label={label}>
      <span className="eyebrow">{label}</span>
      {names.map((name, i) => (
        <a key={name} href={`#solution-${i + 1}`} aria-current={active === i ? "location" : undefined}>
          <span>{String(i + 1).padStart(2, "0")}</span>
          {name}
          <ArrowDownRight size={17} aria-hidden="true" />
        </a>
      ))}
    </nav>
  );
}
