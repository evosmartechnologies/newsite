import {
  capabilityAnchorId,
  serviceHubPages,
  type ServiceHubSlug,
} from "./service-hub-data";

type CapabilityReference = {
  service: ServiceHubSlug;
  title: string;
  menuLabel?: string;
};

type MarketingCategoryDefinition = {
  id: string;
  title: string;
  description: string;
  primaryServices: string[];
  capabilities: CapabilityReference[];
  menuCapabilities: CapabilityReference[];
};

const categoryDefinitions: MarketingCategoryDefinition[] = [
  {
    id: "brand",
    title: "Brand",
    description: "Explore brand discovery, positioning, audience insight, messaging and marketing planning.",
    primaryServices: ["Brand & Marketing Strategy"],
    menuCapabilities: [
      { service: "brand-marketing-strategy", title: "Positioning and differentiation" },
      { service: "brand-marketing-strategy", title: "Message architecture" },
      { service: "brand-marketing-strategy", title: "Brand discovery and audit" },
      { service: "brand-marketing-strategy", title: "Marketing strategy and roadmap" },
      { service: "brand-marketing-strategy", title: "Competitor and category analysis" },
    ],
    capabilities: [
      { service: "brand-marketing-strategy", title: "Brand discovery and audit" },
      { service: "brand-marketing-strategy", title: "Positioning and differentiation" },
      { service: "brand-marketing-strategy", title: "Audience and customer insight" },
      { service: "brand-marketing-strategy", title: "Message architecture" },
      { service: "brand-marketing-strategy", title: "Marketing strategy and roadmap" },
      { service: "brand-marketing-strategy", title: "Competitor and category analysis" },
      { service: "brand-marketing-strategy", title: "Funnel and customer-journey analysis" },
    ],
  },
  {
    id: "social",
    title: "Social",
    description: "Explore channel strategy, content planning, creator collaborations and community support.",
    primaryServices: ["Social Media & Community Marketing"],
    menuCapabilities: [
      { service: "social-media-community-marketing", title: "Channel strategy" },
      { service: "social-media-community-marketing", title: "Content calendars", menuLabel: "Content pillars and calendars" },
      { service: "social-media-community-marketing", title: "Social assets", menuLabel: "Social content and asset creation" },
      { service: "social-media-community-marketing", title: "Message triage", menuLabel: "Community management and prompts" },
      { service: "social-media-community-marketing", title: "Publishing coordination" },
      { service: "social-media-community-marketing", title: "Message triage", menuLabel: "Message triage and escalation" },
    ],
    capabilities: [
      { service: "social-media-community-marketing", title: "Channel strategy" },
      { service: "social-media-community-marketing", title: "Content pillars" },
      { service: "social-media-community-marketing", title: "Content calendars" },
      { service: "social-media-community-marketing", title: "Copywriting and creative direction" },
      { service: "social-media-community-marketing", title: "Social assets" },
      { service: "social-media-community-marketing", title: "Publishing coordination" },
      { service: "social-media-community-marketing", title: "Message triage" },
      { service: "social-media-community-marketing", title: "Community prompts" },
      { service: "social-media-community-marketing", title: "Escalation rules" },
      { service: "social-media-community-marketing", title: "Performance reporting" },
      { service: "social-media-community-marketing", title: "Email campaign support" },
      { service: "models-talent-creator-collaboration", title: "Creator partnerships" },
      { service: "models-talent-creator-collaboration", title: "Influencer campaign coordination" },
      { service: "models-talent-creator-collaboration", title: "UGC and testimonial direction" },
      { service: "models-talent-creator-collaboration", title: "Multi-market adaptation" },
      { service: "media-publishing-pr-distribution", title: "Creator and partner amplification" },
    ],
  },
  {
    id: "media",
    title: "Media",
    description: "Explore production, paid campaigns, publishing, PR and distribution capabilities.",
    primaryServices: ["Media Production, Product Shoots & Ads", "Media Publishing, PR & Distribution"],
    menuCapabilities: [
      { service: "media-production-product-shoots-advertisements", title: "Product photography" },
      { service: "media-production-product-shoots-advertisements", title: "Lifestyle and brand photography" },
      { service: "media-production-product-shoots-advertisements", title: "Video advertisements" },
      { service: "media-production-product-shoots-advertisements", title: "Reels, vertical video and cutdowns", menuLabel: "Reels and vertical video" },
      { service: "media-publishing-pr-distribution", title: "PR story development" },
      { service: "media-publishing-pr-distribution", title: "Media list and outreach planning", menuLabel: "Media outreach and distribution" },
    ],
    capabilities: [
      { service: "media-production-product-shoots-advertisements", title: "Product photography" },
      { service: "media-production-product-shoots-advertisements", title: "Lifestyle and brand photography" },
      { service: "media-production-product-shoots-advertisements", title: "Video advertisements" },
      { service: "media-production-product-shoots-advertisements", title: "Reels, vertical video and cutdowns" },
      { service: "paid-campaigns-performance-marketing", title: "Paid media strategy" },
      { service: "paid-campaigns-performance-marketing", title: "Search campaigns" },
      { service: "paid-campaigns-performance-marketing", title: "Paid social campaigns" },
      { service: "paid-campaigns-performance-marketing", title: "Campaign setup and governance" },
      { service: "paid-campaigns-performance-marketing", title: "Creative and offer testing" },
      { service: "paid-campaigns-performance-marketing", title: "Landing-page alignment" },
      { service: "paid-campaigns-performance-marketing", title: "Conversion measurement and reporting" },
      { service: "media-publishing-pr-distribution", title: "Channel and publishing strategy" },
      { service: "media-publishing-pr-distribution", title: "Owned-channel publishing" },
      { service: "media-publishing-pr-distribution", title: "Paid-media distribution" },
      { service: "media-publishing-pr-distribution", title: "PR story development" },
      { service: "media-publishing-pr-distribution", title: "Media list and outreach planning" },
      { service: "media-publishing-pr-distribution", title: "Press kit and newsroom assets" },
      { service: "media-publishing-pr-distribution", title: "Creator and partner amplification" },
      { service: "media-publishing-pr-distribution", title: "Monitoring and reporting" },
    ],
  },
  {
    id: "data",
    title: "Data",
    description: "Explore search, measurement, reporting, content mapping and workflow quality capabilities.",
    primaryServices: ["Paid Campaigns & Performance Marketing", "SEO & AI Search Visibility"],
    menuCapabilities: [
      { service: "paid-campaigns-performance-marketing", title: "Conversion measurement and reporting" },
      { service: "seo-ai-search-visibility", title: "Search-intent and content mapping" },
      { service: "seo-ai-search-visibility", title: "Technical SEO audit" },
      { service: "paid-campaigns-performance-marketing", title: "Campaign performance analysis" },
      { service: "paid-campaigns-performance-marketing", title: "Creative and offer testing" },
    ],
    capabilities: [
      { service: "paid-campaigns-performance-marketing", title: "Conversion measurement and reporting" },
      { service: "paid-campaigns-performance-marketing", title: "Campaign performance analysis" },
      { service: "seo-ai-search-visibility", title: "Technical SEO audit" },
      { service: "seo-ai-search-visibility", title: "Search-intent and content mapping" },
      { service: "seo-ai-search-visibility", title: "On-page and internal-link optimisation" },
      { service: "seo-ai-search-visibility", title: "Content strategy and production" },
      { service: "seo-ai-search-visibility", title: "Local and regional SEO" },
      { service: "seo-ai-search-visibility", title: "AI implementation" },
      { service: "seo-ai-search-visibility", title: "AI search visibility readiness" },
      { service: "seo-ai-search-visibility", title: "Platform discovery presence" },
      { service: "social-media-community-marketing", title: "Performance reporting" },
      { service: "media-publishing-pr-distribution", title: "Monitoring and reporting" },
      { service: "ai-automation-customer-relationships", title: "Dashboard requirements" },
      { service: "ai-automation-customer-relationships", title: "Quality checks" },
    ],
  },
  {
    id: "experience",
    title: "Experience",
    description: "Explore customer journeys, enquiry handling, follow-up, community and relationship workflows.",
    primaryServices: ["Brand & Marketing Strategy", "AI Automation & Customer Relationships"],
    menuCapabilities: [
      { service: "ai-automation-customer-relationships", title: "Customer-journey mapping" },
      { service: "brand-marketing-strategy", title: "Audience and customer insight" },
      { service: "brand-marketing-strategy", title: "Funnel and customer-journey analysis", menuLabel: "Funnel analysis" },
      { service: "ai-automation-customer-relationships", title: "Enquiry and lead-flow review", menuLabel: "Lead-flow review" },
      { service: "ai-automation-customer-relationships", title: "Customer experience optimisation" },
    ],
    capabilities: [
      { service: "brand-marketing-strategy", title: "Audience and customer insight" },
      { service: "brand-marketing-strategy", title: "Funnel and customer-journey analysis" },
      { service: "ai-automation-customer-relationships", title: "Customer-journey mapping" },
      { service: "ai-automation-customer-relationships", title: "Enquiry and lead-flow review" },
      { service: "ai-automation-customer-relationships", title: "Customer experience optimisation" },
      { service: "ai-automation-customer-relationships", title: "Approved knowledge and tone guidelines" },
      { service: "ai-automation-customer-relationships", title: "FAQ and prompt design" },
      { service: "ai-automation-customer-relationships", title: "Lead routing" },
      { service: "ai-automation-customer-relationships", title: "Follow-up sequences" },
      { service: "ai-automation-customer-relationships", title: "CRM recommendations" },
      { service: "ai-automation-customer-relationships", title: "Email and WhatsApp workflow concepts" },
      { service: "social-media-community-marketing", title: "Message triage" },
      { service: "social-media-community-marketing", title: "Community prompts" },
      { service: "social-media-community-marketing", title: "Escalation rules" },
      { service: "social-media-community-marketing", title: "Email campaign support" },
    ],
  },
  {
    id: "studio",
    title: "Studio",
    description: "Explore creative production, photography, video, talent and social asset capabilities.",
    primaryServices: ["Media Production, Product Shoots & Ads", "Models, Talent & Creator Collaboration"],
    menuCapabilities: [
      { service: "media-production-product-shoots-advertisements", title: "Creative and production concepting" },
      { service: "models-talent-creator-collaboration", title: "Casting direction and shortlisting" },
      { service: "models-talent-creator-collaboration", title: "Model and on-camera talent sourcing", menuLabel: "Model and talent sourcing" },
      { service: "models-talent-creator-collaboration", title: "Creator partnerships" },
      { service: "models-talent-creator-collaboration", title: "UGC and testimonial direction" },
      { service: "media-production-product-shoots-advertisements", title: "Production asset libraries" },
    ],
    capabilities: [
      { service: "media-production-product-shoots-advertisements", title: "Creative and production concepting" },
      { service: "media-production-product-shoots-advertisements", title: "Product photography" },
      { service: "media-production-product-shoots-advertisements", title: "Lifestyle and brand photography" },
      { service: "media-production-product-shoots-advertisements", title: "Video advertisements" },
      { service: "media-production-product-shoots-advertisements", title: "Reels, vertical video and cutdowns" },
      { service: "media-production-product-shoots-advertisements", title: "Art direction and set styling" },
      { service: "media-production-product-shoots-advertisements", title: "Post-production and finishing" },
      { service: "media-production-product-shoots-advertisements", title: "Production asset libraries" },
      { service: "models-talent-creator-collaboration", title: "Casting direction and shortlisting" },
      { service: "models-talent-creator-collaboration", title: "Model and on-camera talent sourcing" },
      { service: "models-talent-creator-collaboration", title: "Creator partnerships" },
      { service: "models-talent-creator-collaboration", title: "Influencer campaign coordination" },
      { service: "models-talent-creator-collaboration", title: "UGC and testimonial direction" },
      { service: "models-talent-creator-collaboration", title: "Shoot-day talent management" },
      { service: "models-talent-creator-collaboration", title: "Multi-market adaptation" },
      { service: "social-media-community-marketing", title: "Copywriting and creative direction" },
      { service: "social-media-community-marketing", title: "Social assets" },
    ],
  },
  {
    id: "platforms",
    title: "Platforms",
    description: "Explore publishing, website, campaign, CRM and operational platform capabilities.",
    primaryServices: ["SEO & AI Search Visibility", "Media Publishing, PR & Distribution", "AI Automation & Customer Relationships"],
    menuCapabilities: [
      { service: "seo-ai-search-visibility", title: "Platform discovery presence" },
      { service: "media-publishing-pr-distribution", title: "Owned-channel publishing" },
      { service: "media-publishing-pr-distribution", title: "Press kit and newsroom assets", menuLabel: "Press kits and newsroom assets" },
      { service: "media-publishing-pr-distribution", title: "Channel and publishing strategy", menuLabel: "Publishing channel strategy" },
      { service: "ai-automation-customer-relationships", title: "CRM recommendations" },
    ],
    capabilities: [
      { service: "seo-ai-search-visibility", title: "Platform discovery presence" },
      { service: "media-publishing-pr-distribution", title: "Owned-channel publishing" },
      { service: "social-media-community-marketing", title: "Publishing coordination" },
      { service: "media-publishing-pr-distribution", title: "Channel and publishing strategy" },
      { service: "paid-campaigns-performance-marketing", title: "Campaign setup and governance" },
      { service: "seo-ai-search-visibility", title: "On-page and internal-link optimisation" },
      { service: "seo-ai-search-visibility", title: "Technical SEO audit" },
      { service: "ai-automation-customer-relationships", title: "CRM recommendations" },
      { service: "ai-automation-customer-relationships", title: "Dashboard requirements" },
      { service: "ai-automation-customer-relationships", title: "Email and WhatsApp workflow concepts" },
      { service: "ai-automation-customer-relationships", title: "Operating documentation" },
    ],
  },
  {
    id: "commerce",
    title: "Commerce",
    description: "Explore product content, landing experiences, search, conversion measurement and customer follow-up.",
    primaryServices: ["Paid Campaigns & Performance Marketing"],
    menuCapabilities: [
      { service: "paid-campaigns-performance-marketing", title: "Landing-page alignment" },
      { service: "paid-campaigns-performance-marketing", title: "Campaign-to-conversion journey" },
      { service: "paid-campaigns-performance-marketing", title: "Paid search and social campaign optimisation" },
    ],
    capabilities: [
      { service: "media-production-product-shoots-advertisements", title: "Product photography" },
      { service: "media-production-product-shoots-advertisements", title: "Production asset libraries" },
      { service: "paid-campaigns-performance-marketing", title: "Landing-page alignment" },
      { service: "paid-campaigns-performance-marketing", title: "Campaign-to-conversion journey" },
      { service: "paid-campaigns-performance-marketing", title: "Paid search and social campaign optimisation" },
      { service: "paid-campaigns-performance-marketing", title: "Search campaigns" },
      { service: "paid-campaigns-performance-marketing", title: "Creative and offer testing" },
      { service: "paid-campaigns-performance-marketing", title: "Conversion measurement and reporting" },
      { service: "seo-ai-search-visibility", title: "Content strategy and production" },
      { service: "seo-ai-search-visibility", title: "Local and regional SEO" },
      { service: "brand-marketing-strategy", title: "Funnel and customer-journey analysis" },
      { service: "ai-automation-customer-relationships", title: "Follow-up sequences" },
    ],
  },
  {
    id: "artificial-intelligence",
    title: "Artificial Intelligence",
    description: "Explore AI implementation, search readiness, workflow design, quality checks and documentation.",
    primaryServices: ["SEO & AI Search Visibility", "AI Automation & Customer Relationships"],
    menuCapabilities: [
      { service: "seo-ai-search-visibility", title: "AI search visibility readiness" },
      { service: "ai-automation-customer-relationships", title: "FAQ and prompt design" },
      { service: "ai-automation-customer-relationships", title: "Lead routing", menuLabel: "Lead routing and follow-up sequences" },
      { service: "ai-automation-customer-relationships", title: "Email and WhatsApp workflow concepts" },
      { service: "ai-automation-customer-relationships", title: "AI-assisted customer support" },
    ],
    capabilities: [
      { service: "seo-ai-search-visibility", title: "AI implementation" },
      { service: "seo-ai-search-visibility", title: "AI search visibility readiness" },
      { service: "ai-automation-customer-relationships", title: "Approved knowledge and tone guidelines" },
      { service: "ai-automation-customer-relationships", title: "FAQ and prompt design" },
      { service: "ai-automation-customer-relationships", title: "AI-assisted customer support" },
      { service: "ai-automation-customer-relationships", title: "Lead routing" },
      { service: "ai-automation-customer-relationships", title: "Follow-up sequences" },
      { service: "ai-automation-customer-relationships", title: "CRM recommendations" },
      { service: "ai-automation-customer-relationships", title: "Email and WhatsApp workflow concepts" },
      { service: "ai-automation-customer-relationships", title: "Dashboard requirements" },
      { service: "ai-automation-customer-relationships", title: "Quality checks" },
      { service: "ai-automation-customer-relationships", title: "Operating documentation" },
    ],
  },
];

function resolveCapability(reference: CapabilityReference) {
  const service = serviceHubPages[reference.service];
  const capability = service.workCovers.find((item) => item.title === reference.title);

  if (!capability) {
    throw new Error(`Unknown capability "${reference.title}" on service "${reference.service}".`);
  }

  return {
    ...capability,
    menuLabel: reference.menuLabel,
    serviceName: service.name,
    serviceSlug: service.slug,
    image: service.image,
    imageAlt: service.imageAlt,
    href: `/services/${service.slug}/#${capabilityAnchorId(capability.title)}`,
  };
}

export const marketingCategoryGroups = categoryDefinitions.map((category) => ({
  ...category,
  href: `/services/${category.id}/`,
  capabilities: category.capabilities.map(resolveCapability),
  menuCapabilities: category.menuCapabilities.map(resolveCapability),
}));

export type MarketingCapability = ReturnType<typeof resolveCapability>;

const mappedCapabilities = new Set(
  marketingCategoryGroups.flatMap((category) =>
    category.capabilities.map((capability) => `${capability.serviceSlug}:${capability.title}`),
  ),
);

for (const service of Object.values(serviceHubPages)) {
  for (const capability of service.workCovers) {
    if (!mappedCapabilities.has(`${service.slug}:${capability.title}`)) {
      throw new Error(`Unmapped capability "${capability.title}" on service "${service.slug}".`);
    }
  }
}
