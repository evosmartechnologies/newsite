import type { Metadata } from "next";
import TechnologyServicesOverview from "@/components/evo/technology-services-overview";

export const metadata: Metadata = {
  title: "Technology Services",
  description:
    "Explore Evo Smart Technologies services for websites, custom AI software, generative AI, agents, integrations, consulting, validation, performance and accessibility.",
  alternates: { canonical: "/technology-services/" },
};

export default function AIAutomationPage() {
  return <TechnologyServicesOverview />;
}
