import type { Metadata } from "next";
import SolutionDetailPage from "@/components/evo/solution-detail-page";
import { solutionPages } from "@/components/evo/solution-page-data";

const solution = solutionPages[1];

export const metadata: Metadata = {
  title: solution.pageTitle,
  description: solution.seoDescription,
  alternates: { canonical: `/solutions/${solution.slug}/` },
  openGraph: {
    title: solution.pageTitle,
    description: solution.seoDescription,
    images: [{ url: solution.poster, alt: solution.label }],
  },
};

export default function DemandCampaignPerformancePage() {
  return <SolutionDetailPage solution={solution} />;
}
