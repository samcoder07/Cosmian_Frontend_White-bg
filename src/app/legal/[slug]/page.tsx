import type { Metadata } from "next";
import { notFound } from "next/navigation";
const pages:Record<string,string>={"privacy-policy":"Privacy Policy","terms-and-conditions":"Terms & Conditions","cookie-policy":"Cookie Policy"};
export function generateStaticParams(){return Object.keys(pages).map(slug=>({slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;return {title:pages[slug]??"Legal",robots:{index:false,follow:false}}}
export default async function LegalPage({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const title=pages[slug];if(!title)notFound();return <section className="section legal-page"><div className="container"><span className="eyebrow">LEGAL</span><h1>{title}</h1><p>This document is pending review and publication by COSMIAN TECHNOLOGIES.</p></div></section>}
