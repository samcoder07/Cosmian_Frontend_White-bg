import type { Metadata } from "next";
import { TechnologiesSection } from "@/components/sections";
import { PageHero, DetailCTA } from "@/components/inner";
export const metadata:Metadata={title:"Technologies",description:"Explore COSMIAN's AI, web, backend, mobile, data and cloud technology expertise.",alternates:{canonical:"/technologies"}};
export default function TechnologiesPage(){return <><PageHero eyebrow="OUR TECHNOLOGY EXPERTISE" title="The Right Technology for Every Challenge" description="We work with modern programming languages, frameworks, platforms and infrastructure tools to develop secure, scalable and maintainable digital solutions."/><TechnologiesSection/><DetailCTA/></>}
