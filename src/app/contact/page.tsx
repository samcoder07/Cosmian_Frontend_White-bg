import type { Metadata } from "next";
import { ContactSection } from "@/components/sections";
export const metadata:Metadata={title:"Contact Us",description:"Tell COSMIAN about your business challenge, product idea or technology requirements.",alternates:{canonical:"/contact"}};
export default function ContactPage(){return <ContactSection/>}
