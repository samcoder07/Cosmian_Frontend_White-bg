import type { Metadata } from "next";
import { TechnologiesSection } from "@/components/sections";
import { PageHero, DetailCTA } from "@/components/inner";
import pageMetadata from "@/data/metadata.json";

export const metadata: Metadata = pageMetadata.technologies;
export default function TechnologiesPage(){return <><PageHero eyebrow="OUR TECHNOLOGY EXPERTISE" title="The Right Technology for Every Challenge" description="We work with modern programming languages, frameworks, platforms and infrastructure tools to develop secure, scalable and maintainable digital solutions."/><TechnologiesSection/><DetailCTA/></>}
