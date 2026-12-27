import type { MetadataRoute } from "next";
import { serviceList } from "@/components/evo/service-data";
import { serviceCategories } from "@/components/evo/service-tree-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.evosmartech.com";
  const corePages = [
    { path: "", priority: 1 },
    { path: "/about/", priority: 0.8 },
    { path: "/services/", priority: 0.9 },
    { path: "/works/", priority: 0.8 },
    { path: "/contact/", priority: 0.8 },
  ];
  return [
    ...corePages.map((page) => ({ url: `${baseUrl}${page.path || "/"}`, changeFrequency: "monthly" as const, priority: page.priority })),
    ...serviceList.map((service) => ({ url: `${baseUrl}/services/${service.slug}/`, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...serviceCategories.flatMap((category) =>
      category.services.map((service) => ({
        url: `${baseUrl}/services/${category.slug}/${service.slug}/`,
        changeFrequency: "monthly" as const,
        priority: 0.7,
      })),
    ),
  ];
}
