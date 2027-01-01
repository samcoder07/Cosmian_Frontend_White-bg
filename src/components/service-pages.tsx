import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, BrainCircuit, Check, ChevronDown, Cloud, Code2, Layers3, PanelsTopLeft, Smartphone, type LucideIcon } from "lucide-react";
import { services, serviceMenus } from "@/data/site";
import copy from "@/data/service-pages.json";
import styles from "@/styles/service-pages.module.css";

type Service = (typeof services)[number];
const icons: Record<string, LucideIcon> = { BrainCircuit, Layers3, Smartphone, Cloud, PanelsTopLeft };

export function ServiceHero({ service }: { service?: Service }) {
  const Icon = service ? icons[service.icon] ?? Code2 : Code2;
  const detail = service && copy.details[service.slug as keyof typeof copy.details];
  const emphasis = service ? service.title.match(/(?:& )?\S+$/)?.[0] : copy.emphasis;
  const title = service ? service.title.slice(0, -(emphasis?.length ?? 0)).trim() : copy.title;
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.heroGrid}`}>
        <div className={styles.intro}>
          <div className={styles.eyebrow}>{copy.eyebrow}</div>
          <h1>
            {title} {emphasis && <em>{emphasis}</em>}
          </h1>
          <p>{service?.description ?? copy.description}</p>
          <div className={styles.actions}>
            <Link className={styles.primary} href="/contact">{copy.discuss}<ArrowUpRight size={18} /></Link>
            <a href="#catalog">{service ? copy.capabilities : copy.browse}<ArrowDown size={16} /></a>
          </div>
        </div>
        <div className={styles.visual}>
          <div className={styles.frame}>
            <Image src={service?.image ?? copy.image} alt={detail?.alt ?? copy.imageAlt} fill
              sizes="(max-width: 800px) 92vw, (max-width: 1500px) 44vw, 640px"
              loading="eager" className={service?.slug === "mobile-development" ? styles.contain : undefined} />
          </div>
          <div className={styles.tile} aria-hidden="true"><Icon size={39} strokeWidth={1.6} /></div>
          <svg className={styles.pulse} viewBox="0 0 184 76" aria-hidden="true" fill="none">
            <path d="M15 46H42L53 30L69 56L88 14L103 48L116 32L127 46H169" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </section>
  );
}

function CapabilityList({ items }: { items: string[] }) {
  return (
    <ul className={styles.checklist}>
      {items.map(item => <li key={item}><Check size={16} aria-hidden="true" />{item}</li>)}
    </ul>
  );
}

export function ServiceDirectory() {
  return (
    <section id="catalog" className={`container ${styles.directory}`} aria-label={copy.directoryTitle}>
      {services.map(service => {
        const Icon = icons[service.icon] ?? Code2;
        const href = `/services/${service.slug}`;
        return (
          <article className={styles.row} key={service.slug} id={service.slug}>
            <span className={styles.symbol}><Icon size={28} strokeWidth={1.6} aria-hidden="true" /></span>
            <div>
              <h2><Link href={href}>{service.title}</Link></h2>
              <p>{service.description}</p>
              <Link href={href} className={styles.explore}>{service.cta}<ArrowUpRight size={17} /></Link>
            </div>
            <div className={styles.preview}>
              <ul>{service.capabilities.slice(0, 3).map(item => <li key={item}>{item}</li>)}</ul>
              <details>
                <summary>{copy.expand} ({service.capabilities.length - 3})<ChevronDown size={16} /></summary>
                <CapabilityList items={service.capabilities.slice(3)} />
              </details>
            </div>
          </article>
        );
      })}
    </section>
  );
}

export function ServiceDetails({ service }: { service: Service }) {
  const detail = copy.details[service.slug as keyof typeof copy.details];
  const menu = serviceMenus.find(item => item.href === `/services/${service.slug}`);
  return (
    <>
      <section id="catalog" className={`container ${styles.catalog}`}>
        <div className={styles.examples}>
          <span className={styles.eyebrow}>{copy.examples}</span>
          <h2>{copy.examplesTitle} <em>{copy.examplesEmphasis}</em></h2>
          {detail?.examples.map((item, i) => (
            <details key={item.title} name="application" open={i === 0}>
              <summary>{item.title}<ChevronDown size={19} /></summary>
              <p>{item.text}</p>
            </details>
          ))}
        </div>
        <div className={styles.panel}>
          <h2>{copy.scopeTitle}</h2>
          <CapabilityList items={service.capabilities} />
          {menu && (
            <details className={styles.preview}>
              <summary>{menu.title}<ChevronDown size={16} /></summary>
              <CapabilityList items={menu.links} />
            </details>
          )}
        </div>
      </section>
      <nav className={`container ${styles.related}`} aria-label={copy.related}>
        <div>
          <h2>{copy.related}</h2>
          <Link href="/services" className={styles.explore}>{copy.all}<ArrowUpRight size={17} /></Link>
        </div>
        <ul>
          {services.filter(item => item.slug !== service.slug).map(item => {
            const Icon = icons[item.icon] ?? Code2;
            return (
              <li key={item.slug}>
                <Link href={`/services/${item.slug}`}><Icon size={23} />{item.label}<ArrowUpRight size={17} /></Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}

export function ServiceClosing() {
  return (
    <section className={styles.closing}>
      <div className={`container ${styles.closeGrid}`}>
        <h2>{copy.closing} <em>{copy.closingEmphasis}</em></h2>
        <div className={styles.actions}>
          <Link className={styles.primary} href="/contact">{copy.discuss}<ArrowUpRight size={18} /></Link>
          <Link href="/portfolio">{copy.portfolio}<ArrowUpRight size={17} /></Link>
        </div>
      </div>
    </section>
  );
}
