"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Animate content as it arrives. All content is visible before hydration.
export function SectionMotion() {
  const pathname = usePathname();

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const targets = document.querySelectorAll<HTMLElement>(
      "main section > .container > *, .hero nav, .hero section, .project-row, .editorial-list > article, .detail-list > article, footer > .container",
    );

    function observe() {
      if (preference.matches || !("IntersectionObserver" in window)) return;
      const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("section-arrival");
          observer.unobserve(entry.target);
        }
      });
      for (const target of targets) {
        // Observe individual projects and entries in long lists.
        if (!target.matches(".portfolio-list, .detail-list, .editorial-list")) observer.observe(target);
      }
      return observer;
    }

    let observer = observe();
    function reset() {
      observer?.disconnect();
      targets.forEach(target => target.classList.remove("section-arrival"));
      observer = observe();
    }
    preference.addEventListener("change", reset);
    return () => {
      preference.removeEventListener("change", reset);
      observer?.disconnect();
      targets.forEach(target => target.classList.remove("section-arrival"));
    };
  }, [pathname]);

  return null;
}
