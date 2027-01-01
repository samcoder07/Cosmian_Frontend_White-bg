"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight, BrainCircuit, Cloud, Database, Globe, Network, Search,
  Server, Smartphone, X, type LucideIcon,
} from "lucide-react";
import { services, technologies } from "@/data/site";
import copy from "@/data/technology-page.json";
import styles from "@/styles/technology-page.module.css";

const categoryIcons: Record<string, LucideIcon> = { BrainCircuit, Globe, Server, Smartphone, Database, Cloud, Network };

function normalize(value: string) {
  return value.toLowerCase().replace(/[.\s-]/g, "");
}

export function TechnologyDirectory() {
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const search = normalize(query);
  const results = technologies.map(category => ({
    ...category,
    items: normalize(category.title).includes(search)
      ? category.items
      : category.items.filter(item => normalize(item).includes(search)),
  })).filter(category => category.items.length);
  const count = new Set(results.flatMap(category => category.items)).size;

  return (
    <section className={`container ${styles.directory}`} id="technologies" aria-labelledby="directory-title">
      <div className={styles.heading}>
        <div>
          <h2 id="directory-title">{copy.directory}</h2>
          <p role="status">
            {count} {count === 1 ? copy.singular : copy.plural} · {results.length} {results.length === 1 ? copy.category : copy.categories}
          </p>
        </div>
        <div className={styles.search}>
          <Search size={19} aria-hidden="true" />
          <input ref={input} type="search" value={query} placeholder={copy.search} aria-label={copy.search}
            onChange={event => setQuery(event.target.value)} />
          {query && (
            <button type="button" aria-label={copy.clear} onClick={() => { setQuery(""); input.current?.focus(); }}>
              <X size={18} />
            </button>
          )}
        </div>
      </div>
      {results.length === 0 && <p className={styles.empty}>{copy.empty}</p>}
      {results.map(category => {
        const Icon = categoryIcons[category.icon] ?? Network;
        const service = services.find(item => item.slug === category.service);
        return (
          <article key={category.title} className={styles.row}>
            <div className={styles.symbol}><Icon size={26} strokeWidth={1.6} aria-hidden="true" /></div>
            <div>
              <h3>{category.title}</h3>
              <p>{category.description}</p>
              {service && <Link href={`/services/${service.slug}`}>{service.cta}<ArrowUpRight size={16} /></Link>}
            </div>
            <ul>{category.items.map(item => <li key={item}>{item}</li>)}</ul>
          </article>
        );
      })}
    </section>
  );
}
