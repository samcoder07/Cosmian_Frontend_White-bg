import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Layers3, MapPin, MessagesSquare, Sparkles, type LucideIcon } from "lucide-react";
import { AboutApproach } from "@/components/about-approach";
import { ServiceClosing } from "@/components/service-pages";
import { contact, industries, portfolio, principles, services } from "@/data/site";
import copy from "@/data/about-page.json";
import pageMetadata from "@/data/metadata.json";
import styles from "@/styles/about-page.module.css";

export const metadata: Metadata = pageMetadata.about;

const icons: Record<string, LucideIcon> = { Sparkles, Layers3, MessagesSquare };
const facts = [
  { label: copy.services, count: services.length, href: "/services" },
  { label: copy.industries, count: industries.length, href: "/industries" },
  { label: copy.projects, count: portfolio.length, href: "/portfolio#projects" },
  { label: copy.offices, count: contact.locations.length, href: "#locations" },
];

function AboutHero() {
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.inner} ${styles.split}`}>
        <div>
          <span className={styles.label}>{copy.label}</span>
          <h1>{copy.title} <em>{copy.emphasis}</em></h1>
          <p>{copy.intro}</p>
          <div className={styles.actions}>
            <Link href="/portfolio">{copy.work}<ArrowUpRight size={18} /></Link>
            <a href="#team">{copy.teamLink}<ArrowDown size={16} /></a>
          </div>
        </div>
        <div className={styles.visual}>
          <div className={styles.photo}>
            <Image src={copy.image} alt={copy.imageAlt} fill loading="eager"
              sizes="(max-width: 820px) 92vw, (max-width: 1500px) 47vw, 710px" />
          </div>
          <div className={styles.seal}>
            <span>{copy.established}</span>
            <strong>{copy.year}</strong>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function AboutPage() {
  const { team, careers } = copy;
  return (
    <>
      <AboutHero />
      <div className={`container ${styles.inner}`} id="about">
        <nav aria-label={copy.overview} className={styles.facts}>
          {facts.map(({ label, count, href }) => (
            <Link href={href} key={label}>
              <strong>{String(count).padStart(2, "0")}</strong>
              <span>{label}</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          ))}
        </nav>
        <section id="team" className={styles.split} aria-labelledby="team-title">
          <div>
            <span className={styles.label}>{team.label}</span>
            <h2 id="team-title">{team.title} <em>{team.emphasis}</em></h2>
            <p>{team.description}</p>
            <p>{team.followUp}</p>
            <Link className={styles.link} href="/services">{team.link}<ArrowUpRight size={17} /></Link>
          </div>
          <div className={styles.principles}>
            {principles.map(item => {
              const Icon = icons[item.icon] ?? Sparkles;
              return (
                <article key={item.title}>
                  <span><Icon size={23} strokeWidth={1.7} aria-hidden="true" /></span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>
      <AboutApproach />
      <section className={`container ${styles.inner} ${styles.split}`} id="careers" aria-labelledby="career-title">
        <div>
          <span className={styles.label}>{careers.label}</span>
          <h2 id="career-title">{careers.title} <em>{careers.emphasis}</em></h2>
          <p>{careers.description}</p>
          <p className={styles.status}>{careers.status}</p>
          <Link className={styles.link} href="/technologies">{careers.link}<ArrowUpRight size={17} /></Link>
        </div>
        <div id="locations" className={styles.locations}>
          <span className={styles.label}>{contact.locationsTitle}</span>
          <ul>
            {contact.locations.map(city => <li key={city}><MapPin size={18} aria-hidden="true" />{city}</li>)}
          </ul>
          <Link className={styles.link} href="/contact#locations">{copy.locationsLink}<ArrowUpRight size={17} /></Link>
        </div>
      </section>
      <ServiceClosing />
    </>
  );
}
