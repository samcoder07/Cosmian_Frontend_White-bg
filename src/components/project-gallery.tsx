"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, LayoutGrid, List, X } from "lucide-react";
import { portfolio } from "@/data/site";
import copy from "@/data/portfolio-page.json";
import styles from "@/styles/portfolio-page.module.css";

const number = (value: number) => String(value).padStart(2, "0");

function useProject() {
  const [index, select] = useState(0);
  const move = (step: number) => select(current => (current + step + portfolio.length) % portfolio.length);
  function navigate(event: KeyboardEvent) {
    if (event.key === "ArrowLeft") move(-1);
    if (event.key === "ArrowRight") move(1);
  }
  return { index, project: portfolio[index], move, select, navigate };
}

function Controls({ index, move }: { index: number; move: (step: number) => void }) {
  return (
    <div className={styles.controls}>
      <button type="button" aria-label={copy.previous} onClick={() => move(-1)}><ArrowLeft size={18} /></button>
      <span>{number(index + 1)} / {number(portfolio.length)}</span>
      <button type="button" aria-label={copy.next} onClick={() => move(1)}><ArrowRight size={18} /></button>
    </div>
  );
}

export function FeaturedProjects() {
  const { index, project, move, navigate } = useProject();
  return (
    <section className={styles.featured} aria-label={copy.featured} onKeyDown={navigate}>
      <a className={styles.screen} href={`#project-${index + 1}`} aria-label={`${copy.open} — ${project.title}`}>
        <Image key={project.image} src={project.image} alt="" fill loading="eager"
          sizes="(max-width: 850px) 90vw, (max-width: 1500px) 47vw, 740px" />
      </a>
      <div className={styles.caption}>
        <a href={`#project-${index + 1}`} aria-live="polite" aria-atomic="true">
          {project.title}<ArrowUpRight size={17} aria-hidden="true" />
        </a>
        <Controls index={index} move={move} />
      </div>
    </section>
  );
}

export function ProjectGallery() {
  const { index, project, move, select, navigate } = useProject();
  const [compact, setCompact] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  function openProject(i: number) {
    select(i);
    dialog.current?.showModal();
    dialog.current?.scrollTo(0, 0);
  }

  return (
    <section className={`container ${styles.gallery}`} id="projects" aria-labelledby="gallery-title">
      <div className={styles.galleryHead}>
        <h2 id="gallery-title">
          {copy.gallery} <em>{copy.galleryEmphasis}</em> <span>{number(portfolio.length)}</span>
        </h2>
        <div className={styles.switcher} role="group" aria-label={copy.layout}>
          <button type="button" aria-pressed={!compact} onClick={() => setCompact(false)}>
            <LayoutGrid size={17} aria-hidden="true" />{copy.grid}
          </button>
          <button type="button" aria-pressed={compact} onClick={() => setCompact(true)}>
            <List size={18} aria-hidden="true" />{copy.list}
          </button>
        </div>
      </div>
      <div className={compact ? styles.list : styles.grid}>
        {portfolio.map((item, i) => (
          <article key={item.title} id={`project-${i + 1}`} className={styles.card} data-visual={item.visual}>
            <div className={styles.preview}>
              <div className={styles.shot}>
                <Image src={item.image} alt="" fill sizes="(max-width: 760px) 90vw, 43vw" />
              </div>
            </div>
            <div className={styles.summary}>
              <div className={styles.meta}>{number(i + 1)} <i /> {item.tag}</div>
              <h3>
                <button type="button" className={styles.projectLink} onClick={() => openProject(i)}
                  aria-label={`${copy.open} — ${item.title}`} aria-haspopup="dialog">
                  {item.title}<span className={styles.expand}><ArrowUpRight size={21} aria-hidden="true" /></span>
                </button>
              </h3>
              <p>{compact ? item.category : item.description}</p>
            </div>
          </article>
        ))}
      </div>
      <dialog ref={dialog} className={styles.dialog} aria-labelledby="project-name" onKeyDown={navigate}
        onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
        <div className={styles.toolbar}>
          <Controls index={index} move={move} />
          <button type="button" aria-label={copy.close} onClick={() => dialog.current?.close()}><X size={19} /></button>
        </div>
        <div className={styles.detail} key={project.title}>
          <div className={styles.large}>
            <Image src={project.image} alt={project.category} fill sizes="(max-width: 900px) 95vw, 66vw" />
          </div>
          <div className={styles.info}>
            <div className={styles.meta}>{project.tag}</div>
            <h3 id="project-name" aria-live="polite">{project.title}</h3>
            <p>{project.category}</p>
            <p>{project.description}</p>
            <h4>{copy.capabilities}</h4>
            <ul>
              {project.capabilities.map(feature => <li key={feature}><Check size={16} aria-hidden="true" />{feature}</li>)}
            </ul>
            <h4>{copy.technology}</h4>
            <p>{project.technologies}</p>
          </div>
        </div>
      </dialog>
    </section>
  );
}
