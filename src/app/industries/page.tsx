import type { Metadata } from "next";
import { industries } from "@/data/site";
import { PageHero, DetailCTA } from "@/components/inner";
import pageMetadata from "@/data/metadata.json";

export const metadata: Metadata = pageMetadata.industries;
export default function IndustriesPage(){return <><PageHero eyebrow="INDUSTRIES WE SERVE" title="Technology Solutions Built Around Your Industry" description="Every industry has different challenges. We combine domain understanding and engineering expertise to build solutions that address specific business needs."/><section className="section"><div className="container editorial-list">{industries.map((x,i)=><article id={`industry-${i+1}`} key={x.title}><span>0{i+1}</span><h2>{x.title}</h2><p>{x.description}</p></article>)}</div></section><DetailCTA/></>}
