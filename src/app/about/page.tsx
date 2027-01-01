import type { Metadata } from "next";
import { AboutSection, HighlightsSection, ProcessSection, ReasonsSection, QualitySection } from "@/components/sections";
import { PageHero, DetailCTA } from "@/components/inner";
import pageMetadata from "@/data/metadata.json";

export const metadata: Metadata = pageMetadata.about;
export default function AboutPage(){return <><PageHero eyebrow="ABOUT COSMIAN" title="Think Beyond. Build Beyond." description="COSMIAN TECHNOLOGIES is a technology and product engineering company focused on building innovative software, intelligent AI solutions and scalable digital platforms."/><AboutSection detail/><HighlightsSection/><ProcessSection/><ReasonsSection/><QualitySection/><section className="section simple-note"><div className="container"><h2 id="team">Our Team</h2><p>Team information will be added after it is approved for publication.</p><h2 id="careers">Careers</h2><p>Career opportunities will be listed here when available.</p></div></section><DetailCTA/></>}
