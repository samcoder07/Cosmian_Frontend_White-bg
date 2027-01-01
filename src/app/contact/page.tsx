import type { Metadata } from "next";
import { ContactSection } from "@/components/sections";
import pageMetadata from "@/data/metadata.json";

export const metadata: Metadata = pageMetadata.contact;
export default function ContactPage(){return <ContactSection standalone />}
