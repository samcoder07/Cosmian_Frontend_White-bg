import type { Metadata } from "next";
import { PortfolioSection } from "@/components/sections";
import { PageHero, DetailCTA } from "@/components/inner";
import pageMetadata from "@/data/metadata.json";

export const metadata: Metadata = pageMetadata.portfolio;
export default function PortfolioPage(){return <><PageHero eyebrow="OUR WORK" title="Ideas Engineered Into Digital Experiences" description="Explore selected software products and platforms built using modern engineering technologies."/><PortfolioSection full/><DetailCTA/></>}
