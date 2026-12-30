import type { Metadata } from "next";
import { PageHero } from "@/components/inner";
export const metadata:Metadata={title:"Blog",description:"Insights from COSMIAN TECHNOLOGIES.",alternates:{canonical:"/blog"}};
export default function BlogPage(){return <><PageHero eyebrow="INSIGHTS" title="Ideas, insights and what comes next." description="Our perspectives on AI, software engineering and digital product development."/><section className="section blog-empty"><div className="container"><span className="eyebrow">COMING SOON</span><h2>Our first stories are on the way.</h2><p>No articles have been published yet. Please check back soon.</p></div></section></>}
