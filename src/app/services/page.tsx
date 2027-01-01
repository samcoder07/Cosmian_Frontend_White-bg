import type { Metadata } from "next";
import { ServiceClosing, ServiceDirectory, ServiceHero } from "@/components/service-pages";
import pageMetadata from "@/data/metadata.json";

export const metadata: Metadata = pageMetadata.services;

export default function ServicesPage() {
  return (
    <>
      <ServiceHero />
      <ServiceDirectory />
      <ServiceClosing />
    </>
  );
}
