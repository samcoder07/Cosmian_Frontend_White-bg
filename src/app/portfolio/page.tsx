import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { FeaturedProjects, ProjectGallery } from "@/components/project-gallery";
import copy from "@/data/portfolio-page.json";
import styles from "@/styles/portfolio-page.module.css";
import pageMetadata from "@/data/metadata.json";

export const metadata: Metadata = pageMetadata.portfolio;

export default function PortfolioPage() {
  return (
    <>
      <section className={styles.hero}>
        <div className={`container ${styles.layout}`}>
          <div className={styles.intro}>
            <span className="eyebrow">{copy.label}</span>
            <h1>{copy.title} <em>{copy.emphasis}</em></h1>
            <p>{copy.intro}</p>
            <div className={styles.actions}>
              <a href="#projects">{copy.browse}<ArrowDown size={17} aria-hidden="true" /></a>
              <Link href="/contact">{copy.contact}<ArrowUpRight size={17} aria-hidden="true" /></Link>
            </div>
          </div>
          <FeaturedProjects />
        </div>
      </section>
      <ProjectGallery />
      <section className={styles.closing}>
        <div className={`container ${styles.bottom}`}>
          <h2>{copy.closing} <em>{copy.closingEmphasis}</em></h2>
          <div className={styles.actions}>
            <Link href="/contact">{copy.contact}<ArrowUpRight size={17} aria-hidden="true" /></Link>
            <Link href="/services">{copy.services}<ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
