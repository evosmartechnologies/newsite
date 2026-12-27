import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SubServicePage from "@/components/evo/subservice-page";
import { getServiceCategory, getSubService, subServices } from "@/components/evo/service-tree-data";

type RouteParams = { slug: string; service: string };

export const dynamicParams = false;

export function generateStaticParams() {
  return subServices.map(({ categorySlug, slug }) => ({ slug: categorySlug, service: slug }));
}

export async function generateMetadata({ params }: { params: Promise<RouteParams> }): Promise<Metadata> {
  const { slug: categorySlug, service: serviceSlug } = await params;
  const categoryData = getServiceCategory(categorySlug);
  const service = getSubService(categorySlug, serviceSlug);
  if (!categoryData || !service) return {};

  const title = `${service.name} in Dubai | Evo Smart Technologies`;
  const descriptionSource = `${service.keyword} in Dubai: ${service.promise}`;
  const description = descriptionSource.length <= 155
    ? descriptionSource
    : `${descriptionSource.slice(0, 152).trimEnd().replace(/\s+\S*$/, "")}…`;
  const url = `/services/${categorySlug}/${service.slug}/`;

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      images: [{ url: service.image, alt: service.imageAlt }],
    },
  };
}

export default async function SubServiceRoute({ params }: { params: Promise<RouteParams> }) {
  const { slug: categorySlug, service: serviceSlug } = await params;
  const categoryData = getServiceCategory(categorySlug);
  const service = getSubService(categorySlug, serviceSlug);
  if (!categoryData || !service) notFound();

  return <SubServicePage service={{ ...service, categorySlug, categoryName: categoryData.name }} />;
}
