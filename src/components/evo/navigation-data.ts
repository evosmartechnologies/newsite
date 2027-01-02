import { marketingCategoryGroups } from "./marketing-category-data";

export type NavigationLink = {
  label: string;
  href: string;
  description?: string;
};

export type NavigationCategory = {
  title: string;
  href?: string;
  primaryServices?: string[];
  links: NavigationLink[];
};

export const solutionEntries: NavigationLink[] = [
  {
    label: "Brand & Market Direction",
    description: "Position your business with a clear audience, story and roadmap.",
    href: "/solutions/brand-market-direction/",
  },
  {
    label: "Demand & Campaign Performance",
    description: "Connect paid campaigns to landing experiences and measurement.",
    href: "/solutions/demand-campaign-performance/",
  },
  {
    label: "Content, Media & Creators",
    description: "Bring production, talent and distribution together around the brief.",
    href: "/solutions/content-media-creators/",
  },
  {
    label: "AI-Enabled Customer Journeys",
    description: "Plan practical customer workflows with clear human oversight.",
    href: "/solutions/ai-enabled-customer-journeys/",
  },
];

export const marketingServiceCategories: NavigationCategory[] = marketingCategoryGroups.map((category) => ({
  title: category.title,
  href: category.href,
  primaryServices: category.primaryServices,
  links: category.menuCapabilities.map((capability) => ({
    label: capability.menuLabel ?? capability.title,
    href: capability.href,
  })),
}));

export const technologyServiceCategories: NavigationCategory[] = [
  {
    title: "Custom Software & Digital Platforms",
    links: [
      {
        label: "Website and commerce experiences",
        description: "Explore web, e-commerce, performance and integration work.",
        href: "/technology-services/websites-commerce/",
      },
      {
        label: "Custom AI software",
        description: "Build AI applications around existing business systems.",
        href: "/technology-services/custom-ai-software-development/",
      },
    ],
  },
  {
    title: "Data, AI & Automation",
    links: [
      {
        label: "Generative AI development",
        description: "Design AI models for useful, repeatable outputs.",
        href: "/technology-services/generative-ai-development/",
      },
      {
        label: "AI agents and copilots",
        description: "Automate defined work with trained AI agents.",
        href: "/technology-services/ai-agents-copilots/",
      },
      {
        label: "AI integration and optimization",
        description: "Connect AI tools to current systems and workflows.",
        href: "/technology-services/ai-integration-optimization/",
      },
      {
        label: "Customer relationship automation",
        description: "Map lead flows, follow-ups and human handoffs.",
        href: "/services/ai-automation-customer-relationships/#capability-crm-recommendations",
      },
    ],
  },
  {
    title: "Consulting Services",
    links: [
      {
        label: "AI consulting",
        description: "Align technology choices with business goals.",
        href: "/technology-services/ai-consulting/",
      },
    ],
  },
  {
    title: "Quality Assurance & Testing",
    links: [
      {
        label: "Responsible AI validation",
        description: "Include fairness, transparency and validation in delivery.",
        href: "/technology-services/responsible-ai-validation/",
      },
      {
        label: "Website performance and accessibility",
        description: "Review digital experiences and integrations.",
        href: "/technology-services/website-performance-accessibility/",
      },
    ],
  },
];
