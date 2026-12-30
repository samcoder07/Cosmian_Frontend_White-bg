import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
export function PageHero({ eyebrow, title, description }: { eyebrow: string, title: string, description: string }) { return <section className="inner-hero"><div className="container"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{description}</p><Link className="text-link" href="/contact">Let&apos;s discuss your project <ArrowUpRight size={18} /></Link></div></section>; }
export function DetailCTA() { return <section className="detail-cta"><div className="container"><h2>Ready to build what&apos;s next?</h2><Link className="button button-primary" href="/contact">Let&apos;s Talk <ArrowUpRight size={17} /></Link></div></section>; }
