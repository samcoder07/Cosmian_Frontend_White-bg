import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Code2, FileCode2 } from "lucide-react";
import { ServiceClosing } from "@/components/service-pages";
import { TechnologyDirectory } from "@/components/technology-directory";
import { portfolio } from "@/data/site";
import copy from "@/data/technology-page.json";
import styles from "@/styles/technology-page.module.css";
import pageMetadata from "@/data/metadata.json";

export const metadata: Metadata = pageMetadata.technologies;

function ProjectStack() {
  const { example } = copy;
  const project = portfolio.findIndex(item => item.title === example.project);
  return (
    <figure className={styles.visual}>
      <div className={styles.editor}>
        <div className={styles.bar} aria-hidden="true">
          <i /><FileCode2 size={16} />{example.file}
        </div>
        <code>
          <span><b>const</b> <strong>stack</strong> = {"{"}</span>
          {Object.entries(example.layers).map(([key, value]) => (
            <span key={key}>{"  "}{key}: <em>&quot;{value}&quot;</em>,</span>
          ))}
          <span>{"};"}<i className={styles.caret} /></span>
        </code>
        <figcaption>
          <div><small>{example.label}</small>{example.project}</div>
          {project >= 0 && (
            <Link href={`/portfolio#project-${project + 1}`}>{example.link}<ArrowUpRight size={16} /></Link>
          )}
        </figcaption>
      </div>
      <span className={styles.badge} aria-hidden="true"><Code2 size={36} /></span>
    </figure>
  );
}

export default function TechnologiesPage() {
  return (
    <>
      <section className={styles.hero}>
        <div className={`container ${styles.layout}`}>
          <div className={styles.intro}>
            <span className="eyebrow">{copy.label}</span>
            <h1>{copy.title} <em>{copy.emphasis}</em></h1>
            <p>{copy.intro}</p>
            <div className={styles.actions}>
              <a href="#technologies">{copy.browse}<ArrowDown size={17} /></a>
              <Link href="/contact">{copy.contact}<ArrowUpRight size={17} /></Link>
            </div>
          </div>
          <ProjectStack />
        </div>
      </section>
      <TechnologyDirectory />
      <ServiceClosing />
    </>
  );
}
