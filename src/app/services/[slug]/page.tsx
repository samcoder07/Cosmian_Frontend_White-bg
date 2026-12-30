import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { notFound } from "next/navigation";
import { services, serviceMenus } from "@/data/site";
import { PageHero, DetailCTA } from "@/components/inner";
export function generateStaticParams() { return services.map(s => ({slug:s.slug})); }
export async function generateMetadata({params}: {params:Promise<{slug:string}>}): Promise<Metadata> { const {slug}=await params; const s=services.find(x=>x.slug===slug); return { title:s?.title ?? "Service", description:s?.description, alternates:{canonical:`/services/${slug}`} }; }
export default async function ServicePage({params}: {params:Promise<{slug:string}>}) { const {slug}=await params; const s=services.find(x=>x.slug===slug); if(!s) notFound(); const menu=serviceMenus.find(m=>m.href.endsWith(slug)); return <><PageHero eyebrow="COSMIAN SERVICES" title={s.title} description={s.description}/><section className="section"><div className="container service-detail"><div className="detail-art"><Image src={s.image} fill sizes="(max-width: 900px) 100vw, 50vw" alt={`${s.title} illustration`} style={{objectFit:"contain"}}/></div><div><span className="eyebrow">OUR CAPABILITIES</span><h2>What we can build together</h2><div className="detail-checks">{s.capabilities.map(c=><div key={c}><Check size={18}/>{c}</div>)}</div></div></div></section>{menu && <section className="section related-section"><div className="container"><h2>Explore {menu.title}</h2><div className="tech-tags">{menu.links.map(x=><span key={x}>{x}</span>)}</div></div></section>}<div className="container back-row"><Link href="/services">← All services</Link><Link href="/contact">Discuss your project <ArrowUpRight size={16}/></Link></div><DetailCTA/></>; }
