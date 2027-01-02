import type { MetadataRoute } from "next";
import { marketingCategoryGroups } from "@/components/evo/marketing-category-data";
import { serviceHubList } from "@/components/evo/service-hub-data";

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
    ...serviceHubList.map((service) => ({ url: `${baseUrl}/services/${service.slug}/`, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...marketingCategoryGroups.map((category) => ({ url: `${baseUrl}/services/${category.id}/`, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
