import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/site";
import { PageHero, DetailCTA } from "@/components/inner";
export const metadata: Metadata = { title: "Services", description: "AI innovation, software engineering and cloud technologies for digital products.", alternates: { canonical: "/services" } };
export default function ServicesPage() { return <><PageHero eyebrow="WHAT WE DO" title="Complete Technology Solutions for Every Stage of Growth" description="We combine AI innovation, software engineering and cloud technologies to help businesses build, launch and scale digital products."/><section className="section"><div className="container detail-list">{services.map(s => <article key={s.slug}><span className="small-number">{s.number} / 05</span><h2>{s.title}</h2><p>{s.description}</p><div className="tech-tags">{s.capabilities.map(c => <span key={c}>{c}</span>)}</div><Link className="text-link" href={`/services/${s.slug}`}>{s.cta}<ArrowUpRight size={17}/></Link></article>)}</div></section><DetailCTA/></>; }
