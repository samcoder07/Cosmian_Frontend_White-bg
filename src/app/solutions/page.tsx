import type { Metadata } from "next";
import { solutions } from "@/data/site";
import { PageHero, DetailCTA } from "@/components/inner";
export const metadata:Metadata={title:"Solutions",description:"AI-powered business, enterprise and digital transformation solutions.",alternates:{canonical:"/solutions"}};
export default function SolutionsPage(){return <><PageHero eyebrow="SOLUTIONS" title="Technology shaped around your next challenge." description="Explore practical ways to apply AI, software and product engineering to your business goals."/><section className="section"><div className="container editorial-list">{solutions.map((s,i)=><article id={`solution-${i+1}`} key={s}><span>0{i+1}</span><h2>{s}</h2><p>Talk with COSMIAN about a solution designed around your requirements and existing systems.</p></article>)}</div></section><DetailCTA/></>}
