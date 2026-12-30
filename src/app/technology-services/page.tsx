import type { Metadata } from "next";
import TechnologyServicesOverview from "@/components/evo/technology-services-overview";

const description =
  "Explore Evo Smart Technologies services for websites, custom AI software, generative AI, agents, integrations, consulting, validation, performance and accessibility.";

export const metadata: Metadata = {
  title: "Technology Services",
  description,
  alternates: { canonical: "/technology-services/" },
  openGraph: {
    title: "Technology Services",
    description,
    url: "/technology-services/",
  },
};

export default function TechnologyServicesPage() {
  return <TechnologyServicesOverview />;
}
