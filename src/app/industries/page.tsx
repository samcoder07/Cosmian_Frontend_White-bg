import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown, ArrowUpRight, Building2, GraduationCap, HeartPulse, Landmark,
  Layers3, Play, Plus, ShoppingBag, UsersRound, type LucideIcon,
} from "lucide-react";
import { ServiceClosing } from "@/components/service-pages";
import { industries, portfolio, services } from "@/data/site";
import copy from "@/data/industry-page.json";
import pageMetadata from "@/data/metadata.json";
import styles from "@/styles/industry-page.module.css";

export const metadata: Metadata = pageMetadata.industries;

const icons: Record<string, LucideIcon> = {
  heart: HeartPulse, bank: Landmark, book: GraduationCap, bag: ShoppingBag,
  building: Building2, users: UsersRound, play: Play, layers: Layers3,
};

type Sector = { label: string; workflow: string; project?: string; service?: string };
const sectors: Record<string, Sector> = copy.sectors;

const directory = industries.map((industry, i) => ({
  ...industry,
  id: `industry-${i + 1}`,
  Icon: icons[industry.icon] ?? Layers3,
  sector: sectors[industry.icon],
}));

function IndustryCollage() {
  return (
    <nav className={styles.collage} aria-label={copy.featuredLabel}>
      {copy.featured.map(key => {
        const item = directory.find(entry => entry.icon === key);
        if (!item) return null;
        return (
          <a key={key} href={`#${item.id}`}>
            <Image src={item.image} alt="" fill loading="eager" sizes="(max-width: 800px) 44vw, 26vw" />
            <span>{item.sector.label}<ArrowDown size={14} aria-hidden="true" /></span>
          </a>
        );
      })}
    </nav>
  );
}

function SectorLink({ sector }: { sector: Sector }) {
  const index = portfolio.findIndex(project => project.title === sector.project);
  const service = services.find(entry => entry.slug === sector.service);
  if (index < 0 && !service) return null;
  return (
    <Link className={styles.link} href={index >= 0 ? `/portfolio#project-${index + 1}` : `/services/${service?.slug}`}>
      {index >= 0 ? `${copy.viewProject} · ${sector.project}` : service?.cta}
      <ArrowUpRight size={16} aria-hidden="true" />
    </Link>
  );
}

export default function IndustriesPage() {
  return (
    <>
      <section className={styles.hero}>
        <div className={`container ${styles.layout}`}>
          <div className={styles.intro}>
            <span className="eyebrow">{copy.label}</span>
            <h1>{copy.title} <em>{copy.emphasis}</em></h1>
            <p>{copy.description}</p>
            <div className={styles.actions}>
              <Link href="/contact">{copy.contact}<ArrowUpRight size={18} aria-hidden="true" /></Link>
              <a href="#industries">{copy.browse}<ArrowDown size={16} aria-hidden="true" /></a>
            </div>
          </div>
          <IndustryCollage />
        </div>
      </section>
      <div className={`container ${styles.directory}`} id="industries">
        <nav className={styles.index} aria-label={copy.directory}>
          {directory.map(({ id, Icon, sector }) => (
            <a key={id} href={`#${id}`}><Icon size={23} strokeWidth={1.65} aria-hidden="true" />{sector.label}</a>
          ))}
        </nav>
        <div className={styles.grid}>
          {directory.map(({ id, title, image, description, sector }, i) => (
            <article className={styles.card} key={id} id={id}>
              <div className={styles.photo}>
                <Image src={image} alt="" fill sizes="(max-width: 800px) 94vw, (max-width: 1450px) 45vw, 670px" />
                <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <h2>{title}</h2>
              </div>
              <div className={styles.body}>
                <p>{description}</p>
                <details>
                  <summary>{copy.example}<Plus size={19} aria-hidden="true" /></summary>
                  <p>{sector.workflow}</p>
                </details>
                <SectorLink sector={sector} />
              </div>
            </article>
          ))}
        </div>
      </div>
      <ServiceClosing />
    </>
  );
}
