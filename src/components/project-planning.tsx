"use client";

import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Blocks, BrainCircuit, Download, PanelsTopLeft, Rocket } from "lucide-react";
import { planning } from "@/data/site";
import styles from "@/styles/project-planning.module.css";

const icons: Record<string, LucideIcon> = { Rocket, PanelsTopLeft, BrainCircuit, Blocks };

export function PlanningSection() {
  const [selected, setSelected] = useState(0);
  const project = planning[selected];
  const brief = [
    `Cosmian | ${project.title}`,
    ...project.questions.map((question, index) => `${index + 1}. ${question}\n\n`),
    "Target launch date:",
    "Budget range:",
    "Additional notes:",
  ].join("\n\n");

  return (
    <section className={styles.section} aria-labelledby="planning-title">
      <div className={`container ${styles.inner}`}>
        <div className={styles.intro}>
          <div>
            <span className={styles.label}>Project planning</span>
            <h2 id="planning-title">Plan your <em>next project.</em></h2>
          </div>
          <p>Features, design and integrations shape your budget and timeline. Choose a project type to see which questions to answer before requesting an estimate.</p>
        </div>
        <div className={styles.layout}>
          <div className={styles.options} role="group" aria-label="Project type">
            {planning.map((item, index) => {
              const Icon = icons[item.icon] ?? Blocks;
              return (
                <label key={item.title}>
                  <Icon size={25} strokeWidth={1.6} aria-hidden="true" />
                  <span><strong>{item.title}</strong>{item.description}</span>
                  <input type="radio" name="project-type" checked={selected === index}
                    onChange={() => setSelected(index)} />
                </label>
              );
            })}
          </div>
          <div className={styles.panel}>
            <div className={styles.chart} aria-hidden="true" key={selected}>
              <i /><i /><i />
            </div>
            <span className={styles.label}>Your project brief</span>
            <div aria-live="polite" aria-atomic="true">
              <h3>{project.title}</h3>
              <ol key={project.title}>
                {project.questions.map(question => <li key={question}>{question}</li>)}
              </ol>
            </div>
            <div className={styles.actions}>
              <a href={`data:text/plain;charset=utf-8,${encodeURIComponent(brief)}`}
                download={`cosmian-${project.title.toLowerCase().replaceAll(" ", "-")}.txt`}>
                <Download size={17} aria-hidden="true" /> Download brief
              </a>
              <Link href="/contact">Get a project estimate <ArrowUpRight size={17} aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
