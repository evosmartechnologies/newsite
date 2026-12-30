export type NavigationLink = {
  label: string;
  href: string;
  description?: string;
};

export type NavigationCategory = {
  title: string;
  links: NavigationLink[];
};

export const solutionEntries: NavigationLink[] = [
  {
    label: "Brand & Market Direction",
    description: "Position your business with a clear audience, story and roadmap.",
    href: "/services/brand-marketing-strategy/#what-we-cover",
  },
  {
    label: "Demand & Campaign Performance",
    description: "Connect paid campaigns to landing experiences and measurement.",
    href: "/services/paid-campaigns-performance-marketing/#what-we-cover",
  },
  {
    label: "Content, Media & Creators",
    description: "Bring production, talent and distribution together around the brief.",
    href: "/services/media-production-product-shoots-advertisements/#what-we-cover",
  },
  {
    label: "AI-Enabled Customer Journeys",
    description: "Plan practical customer workflows with clear human oversight.",
    href: "/services/ai-automation-customer-relationships/#what-we-cover",
  },
];

export const marketingServiceCategories: NavigationCategory[] = [
  {
    title: "Brand",
    links: [
      {
        label: "Positioning and differentiation",
        description: "Find a credible place in the market.",
        href: "/services/brand-marketing-strategy/#capability-positioning-and-differentiation",
      },
      {
        label: "Message architecture",
        description: "Build a practical hierarchy of brand messages.",
        href: "/services/brand-marketing-strategy/#capability-message-architecture",
      },
    ],
  },
  {
    title: "Social",
    links: [
      {
        label: "Channel strategy",
        description: "Give each selected social channel a clear role.",
        href: "/services/social-media-community-marketing/#capability-channel-strategy",
      },
      {
        label: "Community prompts",
        description: "Invite useful conversation with your audience.",
        href: "/services/social-media-community-marketing/#capability-community-prompts",
      },
    ],
  },
  {
    title: "Media",
    links: [
      {
        label: "Product photography",
        description: "Create accurate product imagery for its sales context.",
        href: "/services/media-production-product-shoots-advertisements/#capability-product-photography",
      },
      {
        label: "PR story development",
        description: "Shape substantiated stories and press materials.",
        href: "/services/media-publishing-pr-distribution/#capability-pr-story-development",
      },
    ],
  },
  {
    title: "Data",
    links: [
      {
        label: "Conversion measurement and reporting",
        description: "Connect campaign delivery with available business outcomes.",
        href: "/services/paid-campaigns-performance-marketing/#capability-conversion-measurement-and-reporting",
      },
      {
        label: "Search-intent and content mapping",
        description: "Match audience questions to useful pages.",
        href: "/services/seo-ai-search-visibility/#capability-search-intent-and-content-mapping",
      },
    ],
  },
  {
    title: "Experience",
    links: [
      {
        label: "Customer-journey mapping",
        description: "Identify delays, duplicated steps and human handoffs.",
        href: "/services/ai-automation-customer-relationships/#capability-customer-journey-mapping",
      },
      {
        label: "Audience and customer insight",
        description: "Organise evidence into needs and decision patterns.",
        href: "/services/brand-marketing-strategy/#capability-audience-and-customer-insight",
      },
    ],
  },
  {
    title: "Studio",
    links: [
      {
        label: "Creative and production concepting",
        description: "Turn a communication goal into a visual treatment.",
        href: "/services/media-production-product-shoots-advertisements/#capability-creative-and-production-concepting",
      },
      {
        label: "Casting direction and shortlisting",
        description: "Find people suited to the role, tone and audience.",
        href: "/services/models-talent-creator-collaboration/#capability-casting-direction-and-shortlisting",
      },
    ],
  },
  {
    title: "Platforms",
    links: [
      {
        label: "Platform discovery presence",
        description: "Assess relevant directories and discovery platforms.",
        href: "/services/seo-ai-search-visibility/#capability-platform-discovery-presence",
      },
      {
        label: "Owned-channel publishing",
        description: "Prepare content for channels your business controls.",
        href: "/services/media-publishing-pr-distribution/#capability-owned-channel-publishing",
      },
    ],
  },
  {
    title: "Commerce",
    links: [
      {
        label: "Landing-page alignment",
        description: "Reduce friction between an ad and its next step.",
        href: "/services/paid-campaigns-performance-marketing/#capability-landing-page-alignment",
      },
      {
        label: "Production asset libraries",
        description: "Organise approved assets for ongoing publishing.",
        href: "/services/media-production-product-shoots-advertisements/#capability-production-asset-libraries",
      },
    ],
  },
  {
    title: "Artificial Intelligence",
    links: [
      {
        label: "AI search visibility readiness",
        description: "Prepare accurate brand information for emerging discovery.",
        href: "/services/seo-ai-search-visibility/#capability-ai-search-visibility-readiness",
      },
      {
        label: "FAQ and prompt design",
        description: "Ground AI responses in approved content and guidance.",
        href: "/services/ai-automation-customer-relationships/#capability-faq-and-prompt-design",
      },
    ],
  },
];

export const technologyServiceCategories: NavigationCategory[] = [
  {
    title: "Custom Software & Digital Platforms",
    links: [
      {
        label: "Website and commerce experiences",
        description: "Explore web, e-commerce, performance and integration work.",
        href: "/solutions/#websites",
      },
      {
        label: "Custom AI software",
        description: "Build AI applications around existing business systems.",
        href: "/ai-automation/",
      },
    ],
  },
  {
    title: "Data, AI & Automation",
    links: [
      {
        label: "Generative AI and AI agents",
        description: "Develop AI models, agents and copilots for defined tasks.",
        href: "/ai-automation/",
      },
      {
        label: "AI integration and optimization",
        description: "Connect AI tools to current systems and workflows.",
        href: "/ai-automation/",
      },
      {
        label: "Customer relationship automation",
        description: "Map lead flows, follow-ups and human handoffs.",
        href: "/services/ai-automation-customer-relationships/",
      },
    ],
  },
  {
    title: "Consulting Services",
    links: [
      {
        label: "AI consulting",
        description: "Align technology choices with business goals.",
        href: "/ai-automation/",
      },
    ],
  },
  {
    title: "Quality Assurance & Testing",
    links: [
      {
        label: "Responsible AI validation",
        description: "Include fairness, transparency and validation in delivery.",
        href: "/ai-automation/",
      },
      {
        label: "Website performance and accessibility",
        description: "Review digital experiences and integrations.",
        href: "/solutions/#websites",
      },
    ],
  },
];
