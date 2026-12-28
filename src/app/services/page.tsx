import type { Metadata } from "next";
import ServicesOverview from "@/components/evo/services-overview";

export const metadata: Metadata = {
  title: { absolute: "Brand, Production & Growth Services | Evo Smart Technologies" },
  description: "Explore Evo Smart Technologies services across brand strategy, media production, talent and creators, performance marketing, SEO, social, PR and AI automation.",
  alternates: { canonical: "/services/" },
  openGraph: { title: "Brand, Production & Growth Services | Evo Smart Technologies", description: "Explore Evo Smart Technologies services across brand strategy, media production, talent and creators, performance marketing, SEO, social, PR and AI automation.", url: "/services/", images: [{ url: "/images/studio/studio.webp", alt: "Evo connected digital agency services" }] },
};

export default function Services() {
  return <ServicesOverview />;
}

