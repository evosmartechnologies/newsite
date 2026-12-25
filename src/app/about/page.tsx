import type { Metadata } from "next";
import AboutPage from "@/components/evo/about-page";

export const metadata: Metadata = {
  title: { absolute: "About Evo Smart Technologies | Digital and Creative Partner" },
  description: "Meet Evo Smart Technologies, a team helping businesses plan and deliver brand, digital, content and marketing work.",
  alternates: { canonical: "/about/" },
  openGraph: { title: "About Evo Smart Technologies", description: "Different disciplines. One shared direction. Meet the thinking and working principles behind Evo.", url: "/about/", images: [{ url: "/images/studio/process-plan.webp", alt: "Evo collaborative strategy and planning" }] },
};

export default function About() {
  return <AboutPage />;
}

