import type { Metadata } from "next";
import { PortfolioSection } from "@/components/sections";
import { PageHero, DetailCTA } from "@/components/inner";
export const metadata:Metadata={title:"Portfolio",description:"Selected software products and platform concepts from COSMIAN TECHNOLOGIES.",alternates:{canonical:"/portfolio"}};
export default function PortfolioPage(){return <><PageHero eyebrow="OUR WORK" title="Ideas Engineered Into Digital Experiences" description="Explore selected software products and platforms built using modern engineering technologies."/><PortfolioSection full/><DetailCTA/></>}
