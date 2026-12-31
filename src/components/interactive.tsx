"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BrainCircuit, ChevronDown, Cloud, Layers3, PanelsTopLeft, Smartphone } from "lucide-react";
import studio from "./services.module.css";
import { faqs, services } from "@/data/site";

const serviceNavigation = {
  "ai-development": { label: "AI & automation", Icon: BrainCircuit },
  "software-development": { label: "Software engineering", Icon: Layers3 },
  "mobile-development": { label: "Mobile applications", Icon: Smartphone },
  "cloud-devops": { label: "Cloud & DevOps", Icon: Cloud },
  "ui-ux-quality-engineering": { label: "Design & quality", Icon: PanelsTopLeft },
};

export function ServiceShowcase() {
  const [active, setActive] = useState(0);
  const service = services[active];

  return (
    <div className={studio.showcase}>
      <div className={studio.tabs} role="tablist" aria-label="Engineering services" aria-orientation="horizontal">
        {services.map((item, index) => {
          const { label, Icon } = serviceNavigation[item.slug as keyof typeof serviceNavigation];
          return (
            <button key={item.slug} id={`service-tab-${index}`} type="button" role="tab"
              aria-selected={active === index} aria-controls="service-panel" tabIndex={active === index ? 0 : -1}
              onClick={() => setActive(index)}
              onKeyDown={event => {
                const last = services.length - 1;
                const destination = { ArrowRight: (index + 1) % services.length,
                  ArrowLeft: (index + last) % services.length, Home: 0, End: last }[event.key];
                if (destination === undefined) return;
                event.preventDefault();
                setActive(destination);
                document.getElementById(`service-tab-${destination}`)?.focus();
              }}>
              <Icon size={20} aria-hidden="true" />
              <span>{label}</span>
            </button>
          );
        })}
      </div>
      <div className={studio.panel} key={service.slug} role="tabpanel" id="service-panel"
        aria-labelledby={`service-tab-${active}`} tabIndex={0}>
        <div className={studio.copy}>
          <h3>{service.title}</h3>
          <p>{service.description}</p>
          <div className={studio.capabilities}>
            <h4>Capabilities</h4>
            <ul>{service.capabilities.slice(0, 4).map(item => <li key={item}>{item}</li>)}</ul>
            <details>
              <summary>More capabilities ({service.capabilities.length - 4}) <ChevronDown size={15}/></summary>
              <ul>{service.capabilities.slice(4).map(item => <li key={item}>{item}</li>)}</ul>
            </details>
          </div>
          <Link className={studio.action} href={`/services/${service.slug}`}>{service.cta} <ArrowUpRight size={17}/></Link>
        </div>
        <div className={`${studio.art} ${service.slug !== "mobile-development" ? studio.artPhoto : ""}`}>
          <Image src={service.image} fill sizes="(max-width: 680px) 85vw, (max-width: 1200px) 44vw, 520px" alt="" />
        </div>
      </div>
    </div>
  );
}
export function FAQ() {
  const [active,setActive] = useState<number|null>(0);
  return <div className="faq-list">{faqs.map((f,i) => <div className={`faq-item ${active === i ? "open" : ""}`} key={f.question}><h3><button id={`faq-button-${i}`} aria-expanded={active === i} aria-controls={`faq-answer-${i}`} onClick={() => setActive(active === i ? null : i)}><span className="faq-index">{String(i+1).padStart(2,"0")}</span><span>{f.question}</span><ChevronDown size={20}/></button></h3><div id={`faq-answer-${i}`} role="region" aria-labelledby={`faq-button-${i}`} hidden={active !== i}><p>{f.answer}</p></div></div>)}</div>;
}
