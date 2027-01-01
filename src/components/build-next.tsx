import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { buildNext } from "@/data/site";
import styles from "@/styles/build-next.module.css";

function PaperPlane() {
  return (
    <svg className={styles.art} viewBox="0 0 560 460" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="wing-top" x2=".9" y2=".55">
          <stop stopColor="#ffffff" />
          <stop offset=".55" stopColor="#92ffeb" />
          <stop offset="1" stopColor="#17bcbf" />
        </linearGradient>
        <linearGradient id="wing-side" x1=".2" y1="1" x2=".85" y2=".1">
          <stop stopColor="#288bdf" />
          <stop offset=".48" stopColor="#4ae6ec" />
          <stop offset="1" stopColor="#ebfffc" />
        </linearGradient>
        <linearGradient id="fold" x2=".85" y2=".2">
          <stop stopColor="#0b538e" />
          <stop offset="1" stopColor="#0ccdc1" />
        </linearGradient>
        <path id="spark" d="M0-10Q1-1 9 0Q1 1 0 10Q-1 1-9 0Q-1-1 0-10" />
      </defs>
      <g stroke="#89edfa" strokeOpacity=".17" transform="rotate(-24 306 230)">
        <ellipse cx="306" cy="230" rx="282" ry="153" />
        <ellipse cx="306" cy="230" rx="315" ry="184" strokeDasharray="3 8" />
        <circle cx="306" cy="230" r="184" />
        <circle cx="24" cy="230" r="4" fill="#77eddc" />
        <circle cx="506" cy="338" r="3" fill="#98e6ff" />
      </g>
      <g fill="#c8fffa">
        <use href="#spark" x="174" y="111" />
        <use href="#spark" x="453" y="307" />
        <use href="#spark" transform="translate(294 415) scale(.65)" />
      </g>
      <path className={styles.trail} d="M-16 425C130 457 203 309 121 310C47 311 111 475 269 285"
        stroke="#8df8ef" strokeWidth="2" strokeLinecap="round" strokeDasharray="5 9" />
      <g className={styles.plane} strokeLinejoin="round">
        <path d="M232 230L481 68L254 315Z" fill="url(#fold)" stroke="#5adbe7" />
        <path d="M254 315L278 246L341 273Z" fill="#126cb6" stroke="#74dfff" />
        <path d="M97 181L481 68L232 230Z" fill="url(#wing-top)" stroke="#d4fff5" strokeWidth="2" />
        <path d="M254 315L269 247L481 68Z" fill="#7afbea" />
        <path d="M269 247L481 68L390 319Z" fill="url(#wing-side)" stroke="#cbffff" strokeWidth="2" />
        <path d="M97 181L481 68L174 208ZM269 247L481 68L323 279Z" fill="white" opacity=".23" />
      </g>
    </svg>
  );
}

export function CTASection() {
  const { label, title, emphasis, description, primary, secondary } = buildNext;
  return (
    <section className={styles.section} aria-labelledby="build-next-title">
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <span className={styles.label}>{label}</span>
          <h2 id="build-next-title">{title} <em>{emphasis}</em></h2>
          <p>{description}</p>
          <div className={styles.actions}>
            <Link href={primary.href}>{primary.label}<ArrowUpRight size={19} aria-hidden="true" /></Link>
            <Link href={secondary.href}>{secondary.label}<ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
        </div>
        <PaperPlane />
      </div>
    </section>
  );
}
