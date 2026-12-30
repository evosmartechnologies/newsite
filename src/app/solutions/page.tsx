import type { Metadata } from "next";
import SolutionsOverview from "@/components/evo/solutions-overview";

export const metadata: Metadata = {
  title: "Business Solutions",
  description:
    "Explore brand strategy, websites and commerce, digital marketing, and practical AI automation from Evo Smart Technologies.",
};

export default function Solutions() {
  return <SolutionsOverview />;
}
