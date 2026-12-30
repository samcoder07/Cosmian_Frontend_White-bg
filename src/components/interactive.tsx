"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { faqs, services } from "@/data/site";

export function ServiceShowcase() {
  const [active, setActive] = useState(0);
  const service = services[active];
  return <div className="service-showcase"><div className="service-tabs" role="tablist" aria-label="Service categories">{services.map((s,i) => <button key={s.title} type="button" role="tab" aria-selected={active === i} aria-controls="service-panel" id={`service-tab-${i}`} className={active === i ? "selected" : ""} onClick={() => setActive(i)}><span>{s.number}</span><strong>{s.title}</strong><ArrowUpRight size={17}/></button>)}</div><div className="service-panel" role="tabpanel" id="service-panel" aria-labelledby={`service-tab-${active}`} key={active}><div className="service-panel-art"><Image src={service.image} fill sizes="(max-width: 900px) 100vw, 50vw" alt={`${service.title} illustration`} style={{objectFit:"contain"}}/></div><div className="service-panel-content"><span className="mini-label">{service.number} / 05</span><h3>{service.title}</h3><p>{service.description}</p><div className="capability-tags">{service.capabilities.map(c => <span key={c}>{c}</span>)}</div><Link href={`/services/${service.slug}`} className="text-link">{service.cta} <ArrowUpRight size={18}/></Link></div></div></div>;
}
export function FAQ() {
  const [active,setActive] = useState<number|null>(0);
  return <div className="faq-list">{faqs.map((f,i) => <div className={`faq-item ${active === i ? "open" : ""}`} key={f.question}><h3><button id={`faq-button-${i}`} aria-expanded={active === i} aria-controls={`faq-answer-${i}`} onClick={() => setActive(active === i ? null : i)}><span className="faq-index">{String(i+1).padStart(2,"0")}</span><span>{f.question}</span><ChevronDown size={20}/></button></h3><div id={`faq-answer-${i}`} role="region" aria-labelledby={`faq-button-${i}`} hidden={active !== i}><p>{f.answer}</p></div></div>)}</div>;
}
