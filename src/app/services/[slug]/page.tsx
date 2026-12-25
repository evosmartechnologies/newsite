import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServicePage from "@/components/evo/service-page";
import { servicePages, serviceSlugs, type ServiceSlug } from "@/components/evo/service-data";

export function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = servicePages[slug as ServiceSlug];
  if (!service) return {};
  return {
    title: { absolute: service.metaTitle },
    description: service.metaDescription,
    alternates: { canonical: `/services/${service.slug}/` },
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      url: `/services/${service.slug}/`,
      images: [{ url: service.image, alt: service.imageAlt }],
    },
  };
}

export default async function ServiceRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = servicePages[slug as ServiceSlug];
  if (!service) notFound();

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.shortName,
    description: service.metaDescription,
    provider: { "@type": "Organization", name: "Evo Smart Technologies", url: "https://www.evosmartech.com/" },
    areaServed: "United Arab Emirates",
    url: `https://www.evosmartech.com/services/${service.slug}/`,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <ServicePage service={service} />
    </>
  );
}
