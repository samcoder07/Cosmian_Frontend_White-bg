"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import styles from "@/styles/hero-ecosystem.module.css";

const slideDelay = 4000;

export function PlatformCarousel({ platforms }: { platforms: { name: string; icon?: string }[] }) {
  const track = useRef<HTMLUListElement>(null);
  const id = useId();
  const [step, setStep] = useState(0);
  const [count, setCount] = useState(0);
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [touching, setTouching] = useState(false);

  useEffect(() => {
    const list = track.current;
    if (!list || !list.firstElementChild) return;
    const observer = new ResizeObserver(() => {
      const stride = list.firstElementChild!.getBoundingClientRect().width + parseFloat(getComputedStyle(list).columnGap);
      if (!stride) return;
      const last = Math.round((list.scrollWidth - list.clientWidth) / stride);
      setStep(stride);
      setCount(last + 1);
      setActive(Math.min(last, Math.round(list.scrollLeft / stride)));
    });
    observer.observe(list);
    return () => observer.disconnect();
  }, [platforms.length]);

  useEffect(() => {
    const list = track.current;
    if (!list || count < 2 || hovered || focused || touching) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number;
    function schedule() {
      window.clearTimeout(timer);
      if (motion.matches || document.hidden) return;
      timer = window.setTimeout(() => {
        list?.scrollTo({ left: ((active + 1) % count) * step });
      }, slideDelay);
    }
    schedule();
    list.addEventListener("scroll", schedule, { passive: true });
    motion.addEventListener("change", schedule);
    document.addEventListener("visibilitychange", schedule);
    return () => {
      window.clearTimeout(timer);
      list.removeEventListener("scroll", schedule);
      motion.removeEventListener("change", schedule);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, [active, count, step, hovered, focused, touching]);

  function goTo(index: number) {
    if (count) track.current?.scrollTo({ left: ((index + count) % count) * step });
  }

  return (
    <div className={styles.carousel} role="region" aria-roledescription="carousel" aria-label="Technology platforms"
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      onTouchStart={() => setTouching(true)} onTouchEnd={() => setTouching(false)} onTouchCancel={() => setTouching(false)}
      onFocus={() => setFocused(true)} onBlur={(event) => setFocused(event.currentTarget.contains(event.relatedTarget))}>
      <ul id={id} ref={track} className={styles.track} tabIndex={0} aria-label="Platforms"
        onScroll={(event) => {
          if (step) setActive(Math.max(0, Math.min(count - 1, Math.round(event.currentTarget.scrollLeft / step))));
        }}
        onKeyDown={(event) => {
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
          event.preventDefault();
          goTo(active + (event.key === "ArrowRight" ? 1 : -1));
        }}>
        {platforms.map(({ name, icon }) => (
          <li key={name}>
            {icon && <Image src={`/assets/tech/${icon}.svg`} width={24} height={24} alt="" />}
            {name}
          </li>
        ))}
      </ul>
      <div className={styles.dots}>
        {platforms.slice(0, count).map(({ name }, index) => (
          <button key={name} type="button" aria-label={`Show platforms starting with ${name}`}
            aria-controls={id} aria-current={active === index ? "true" : undefined} onClick={() => goTo(index)} />
        ))}
      </div>
    </div>
  );
}
