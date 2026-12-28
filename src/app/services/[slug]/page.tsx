import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceHubDetail from "@/components/evo/service-hub-detail";
import { serviceHubList, serviceHubSlugs } from "@/components/evo/service-hub-data";

export const dynamicParams = false;

export function generateStaticParams() {
  return serviceHubSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = serviceHubList.find((item) => item.slug === slug);
  if (!service) return {};
  const url = `/services/${service.slug}/`;

  return {
    title: { absolute: service.metaTitle },
    description: service.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      url,
      images: [{ url: service.image, alt: service.imageAlt }],
    },
  };
}

export default async function ServiceRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = serviceHubList.find((item) => item.slug === slug);
  if (!service) notFound();

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.metaDescription,
    provider: { "@type": "Organization", name: "Evo Smart Technologies", url: "https://www.evosmartech.com/" },
    areaServed: "United Arab Emirates",
    url: `https://www.evosmartech.com/services/${service.slug}/`,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <ServiceHubDetail service={service} />
    </>
  );
}
