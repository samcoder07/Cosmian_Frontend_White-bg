import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Cloud, Code2, Cpu, Workflow } from "lucide-react";
import { solutions } from "@/data/site";
import { DetailCTA } from "@/components/inner";
import styles from "@/styles/solutions.module.css";

import pageMetadata from "@/data/metadata.json";

export const metadata: Metadata = pageMetadata.solutions;

function SolutionStack() {
  return (
    <svg className={styles.art} viewBox="0 0 600 460" aria-hidden="true">
      <defs>
        <linearGradient id="edge">
          <stop stopColor="#0877b9" />
          <stop offset=".1" stopColor="#56e9e0" />
          <stop offset=".48" stopColor="#0596b6" />
          <stop offset=".55" stopColor="#096eac" />
          <stop offset=".94" stopColor="#093c80" />
          <stop offset="1" stopColor="#36bcea" />
        </linearGradient>
        <linearGradient id="glass" x2="1" y2="1">
          <stop stopColor="#fff" />
          <stop offset=".52" stopColor="#e7ffff" />
          <stop offset="1" stopColor="#81cef0" />
        </linearGradient>
        <linearGradient id="brand" x2=".8" y2="1">
          <stop stopColor="#03dba9" />
          <stop offset="1" stopColor="#08458b" />
        </linearGradient>
        <path id="plate" d="M160 0 Q140 -11 160 -22 L279 -87 Q300 -98 321 -87 L440 -22 Q460 -11 440 0 L321 65 Q300 76 279 65Z" />
        <path id="wire" d="M98 106 V146 Q98 158 110 164 L300 268" />
      </defs>
      {[Cpu, Cloud, Workflow, Code2].map((Icon, i) => (
        <g key={i} transform={`translate(${i % 2 ? 600 : 0} ${i > 1 ? 460 : 0}) scale(${i % 2 ? -1 : 1} ${i > 1 ? -1 : 1})`}>
          <g fill="none" strokeWidth="2">
            <use href="#wire" stroke="#a5dce6" />
            <use href="#wire" stroke="#00bfae" className={styles.signal} />
          </g>
          <rect className={styles.tile} x="62" y="48" width="72" height="72" rx="21" fill="white" stroke="#cfedf3" />
          <g transform={`translate(98 84) scale(${i % 2 ? -1 : 1} ${i > 1 ? -1 : 1})`}>
            <Icon x="-17" y="-17" size={34} strokeWidth={1.7} color={i % 3 ? "#0877b9" : "#009e93"} />
          </g>
        </g>
      ))}
      {[318, 253, 188].map((y, i) => (
        <g key={y} transform={`translate(0 ${y})`}>
          <g className={styles.layer} style={{ animationDelay: `${i * -0.6}s` }}>
            <path fill="url(#edge)" d="M150 -11 H450 V7 Q450 13 440 18 L321 83 Q300 94 279 83 L160 18 Q150 13 150 7Z" />
            <use href="#plate" fill={i === 2 ? "url(#glass)" : "url(#brand)"} stroke="#fff" strokeWidth="2" />
            <use href="#plate" transform="translate(30 -1) scale(.9)" fill="none" stroke={i === 2 ? "#92dce5" : "#69fff0"} />
            {i === 2 && (
              <path transform="translate(300 -11) scale(1 .56) rotate(-32) translate(-50 -50)"
                fill="url(#brand)" d="M0 22 40 0H100V28H51L29 41V67L52 79L100 54V81L42 100L0 78Z" />
            )}
          </g>
        </g>
      ))}
    </svg>
  );
}

export default function SolutionsPage() {
  return (
    <>
      <section className={styles.hero}>
        <div className={`container ${styles.layout}`}>
          <div className={styles.copy}>
            <span className="eyebrow">Solutions</span>
            <h1>Technology shaped around your <span>next challenge.</span></h1>
            <p>Explore practical ways to apply AI, software and product engineering to your business goals.</p>
            <div className={styles.actions}>
              <Link className="button button-primary" href="/contact">Let&apos;s discuss your project <ArrowUpRight size={18} /></Link>
              <a href="#solutions">Explore solutions <ArrowDown size={17} /></a>
            </div>
          </div>
          <SolutionStack />
        </div>
      </section>
      <section className={`section ${styles.list}`} id="solutions">
        <div className="container editorial-list">
          {solutions.map((s, i) => (
            <article id={`solution-${i + 1}`} key={s}>
              <span>0{i + 1}</span>
              <h2>{s}</h2>
              <p>Talk with COSMIAN about a solution designed around your requirements and existing systems.</p>
            </article>
          ))}
        </div>
      </section>
      <DetailCTA />
    </>
  );
}
