import type { Metadata } from "next";
import ServicesOverview from "@/components/evo/services-overview";

export const metadata: Metadata = {
  title: { absolute: "Digital, Creative and Marketing Services | Evo Smart Technologies" },
  description: "Explore Evo’s brand strategy, web design, SEO, digital marketing, content, influencer campaigns, talent management and production services.",
  alternates: { canonical: "/services/" },
  openGraph: { title: "Digital, Creative and Marketing Services | Evo Smart Technologies", description: "Explore Evo’s brand strategy, web design, SEO, digital marketing, content, influencer campaigns, talent management and production services.", url: "/services/", images: [{ url: "/images/studio/studio.webp", alt: "Evo connected digital agency services" }] },
};

export default function Services() {
  return <ServicesOverview />;
}

