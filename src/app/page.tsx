import type { Metadata } from "next";
import HomePage from "@/components/evo/home-page";

export const metadata: Metadata = {
  title: { absolute: "Evo Smart Technologies | Digital, Creative & Marketing Services" },
  description:
    "Evo Smart Technologies helps businesses build their brand, website and audience through digital strategy, content, marketing, creator partnerships and production.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return <HomePage />;
}
