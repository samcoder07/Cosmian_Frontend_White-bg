import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { services } from "@/data/site";
import { ServiceClosing, ServiceDetails, ServiceHero } from "@/components/service-pages";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

function getService(slug: string) {
  const service = services.find(item => item.slug === slug);
  if (!service) notFound();
  return service;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { title, description } = getService(slug);
  return { title, description, alternates: { canonical: `/services/${slug}` } };
}

export default async function ServicePage({ params }: Props) {
  const service = getService((await params).slug);
  return (
    <>
      <ServiceHero service={service} />
      <ServiceDetails service={service} />
      <ServiceClosing />
    </>
  );
}
