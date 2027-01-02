export type ServiceHubSlug =
  | "brand-marketing-strategy"
  | "media-production-product-shoots-advertisements"
  | "models-talent-creator-collaboration"
  | "paid-campaigns-performance-marketing"
  | "seo-ai-search-visibility"
  | "social-media-community-marketing"
  | "media-publishing-pr-distribution"
  | "ai-automation-customer-relationships";

export type ServiceHubContent = {
  slug: ServiceHubSlug;
  name: string;
  summary: string;
  headline: string;
  description: string;
  metaTitle: string;
  metaDescription: string;
  image: string;
  imageAlt: string;
  accent: "lime" | "violet" | "coral" | "blue";
  promise: string;
  whyItMatters: string;
  workCovers: { title: string; copy: string }[];
  process: { title: string; copy: string }[];
  deliverables: string[];
  measurement: string;
  additional?: { title: string; copy: string; points: string[] };
  faqs: { question: string; answer: string }[];
  related: ServiceHubSlug[];
  ctaTitle: string;
};

export const capabilityAnchorId = (title: string) =>
  `capability-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;

const discover: ServiceHubContent["process"][number] = {
  title: "Discover",
  copy: "We listen to your team, review the current experience and agree the audience, constraints and business outcome before recommending activity.",
};
const strategize: ServiceHubContent["process"][number] = {
  title: "Strategize",
  copy: "We turn the evidence into a focused plan, define ownership and approvals, and set realistic indicators for learning and progress.",
};
const execute: ServiceHubContent["process"][number] = {
  title: "Execute",
  copy: "The agreed work moves through named owners, useful review points and documented decisions, with dependencies surfaced early.",
};
const optimize: ServiceHubContent["process"][number] = {
  title: "Optimize",
  copy: "We review available results against the starting point, explain what can and cannot be concluded, and prioritise the next improvement.",
};

const commonProcess = [discover, strategize, execute, optimize];

export const serviceHubPages: Record<ServiceHubSlug, ServiceHubContent> = {
  "brand-marketing-strategy": {
    slug: "brand-marketing-strategy",
    name: "Brand & Marketing Strategy",
    summary: "Give your market position, customer insight and marketing priorities one clear direction.",
    headline: "Make the next move from a clearer point of view.",
    description: "We connect what makes your business valuable with what customers need and what the market rewards. The result is a practical strategic direction for brand and marketing decisions, not a deck that sits on a shelf.",
    metaTitle: "Brand & Marketing Strategy Services | Evo Smart Technologies",
    metaDescription: "Clarify your positioning, audience, messages and marketing roadmap with brand and marketing strategy from Evo Smart Technologies.",
    image: "/tek-assets/static/Al-Hussaini-7ebb2bb2ca6e101cff89077bfc006adf.webp",
    imageAlt: "Al Hussaini watch storefront presented across desktop, tablet and mobile",
    accent: "lime",
    promise: "Turn scattered opinions, channel activity and business goals into a shared direction your team can use to make decisions.",
    whyItMatters: "When a brand cannot explain who it is for or why it is different, every campaign has to solve that problem again. A useful strategy aligns the proposition, audience, messages and customer journey before time and budget are committed.",
    workCovers: [
      { title: "Brand discovery and audit", copy: "Review existing identity, communications, customer touchpoints and internal assumptions to establish what is working and where clarity is missing." },
      { title: "Positioning and differentiation", copy: "Define the audience, value and credible distinction that can guide how your brand competes and communicates." },
      { title: "Audience and customer insight", copy: "Organise available research, customer conversations and behavioural evidence into needs, barriers and decision patterns." },
      { title: "Message architecture", copy: "Create a usable hierarchy of core messages, proof points and tone for the people who explain your offer." },
      { title: "Marketing strategy and roadmap", copy: "Sequence channels, initiatives and dependencies around commercial priorities and team capacity." },
      { title: "Competitor and category analysis", copy: "Map category conventions and competitor choices to identify credible whitespace rather than imitate familiar tactics." },
      { title: "Funnel and customer-journey analysis", copy: "Connect discovery, evaluation, enquiry and retention, noting where information or handoffs break down." },
    ],
    process: commonProcess,
    deliverables: [
      "Brand and marketing audit with decision-ready findings",
      "Audience segments and customer-journey observations",
      "Positioning statement, differentiators and supporting evidence",
      "Message architecture and practical tone guidance",
      "Competitor and category opportunity map",
      "Channel priorities, measurement framework and sequenced roadmap",
    ],
    measurement: "We agree a baseline and review indicators that match the brief: message understanding, relevant brand-search demand, qualified enquiry quality, conversion behaviour or adoption of the strategy across teams. The selected measures depend on data access and the time horizon; strategy cannot guarantee a market outcome.",
    faqs: [
      { question: "Can you work with our current brand instead of rebranding?", answer: "Yes. Discovery may show that the identity is already useful and the real need is sharper positioning, messages or channel priorities. Recommendations focus on the problem rather than assuming a redesign." },
      { question: "What do you need from our team to begin?", answer: "Useful inputs include business goals, existing research, customer feedback, sales materials, analytics access where available and time with decision-makers. We identify gaps together rather than treating missing data as a reason to guess." },
      { question: "Can the strategy cover more than one market?", answer: "Yes. We can compare audiences and market conditions across the agreed territories, while separating shared brand foundations from language, cultural or channel adaptations that need local review." },
      { question: "Will Evo help implement the roadmap?", answer: "The roadmap can connect to our production, paid media, SEO, social and publishing teams. We define each workstream, budget and owner separately so the strategy remains actionable without implying unscoped execution." },
    ],
    related: ["paid-campaigns-performance-marketing", "seo-ai-search-visibility", "social-media-community-marketing"],
    ctaTitle: "Bring the questions your next strategy needs to answer.",
  },
  "media-production-product-shoots-advertisements": {
    slug: "media-production-product-shoots-advertisements",
    name: "Media Production, Product Shoots & Ads",
    summary: "Plan and produce a considered image and video library for product, brand and campaign use.",
    headline: "Create the right story, then capture it for every useful format.",
    description: "From an initial concept to a well-organised handover, we bring creative direction and production planning together. Each shoot is shaped around the product, audience, channel specifications and rights required for the work.",
    metaTitle: "Media Production, Product Shoots & Ads | Evo Smart Technologies",
    metaDescription: "Plan product photography, lifestyle shoots, video ads, vertical edits and production asset libraries with Evo Smart Technologies.",
    image: "/tek-assets/static/6fefdd1d1c21a29af2a9f6e4e6af1865/906b3/banner-men-img.webp",
    imageAlt: "Lifestyle campaign visual showing a runner alongside a nutrition app",
    accent: "coral",
    promise: "Deliver a coherent set of production assets that presents the product clearly and is planned for its actual placements.",
    whyItMatters: "A polished image can still be difficult to use if it misses the brief, platform format or usage permission. Agreeing the story, shot requirements and intended use before production reduces avoidable reshoots and makes the final library easier to deploy.",
    workCovers: [
      { title: "Creative and production concepting", copy: "Translate the communication objective into a visual direction, treatment and practical production approach." },
      { title: "Product photography", copy: "Capture packshots, details and styled frames that show the product accurately and suit its sales context." },
      { title: "Lifestyle and brand photography", copy: "Build human and environmental context around the offer while keeping the brand's intended tone consistent." },
      { title: "Video advertisements", copy: "Develop and produce video concepts around a clear hook, message and action for the agreed campaign placements." },
      { title: "Reels, vertical video and cutdowns", copy: "Plan mobile-first framing, opening moments, durations and edits that respect the needs of each placement." },
      { title: "Art direction and set styling", copy: "Coordinate references, props, colour, lighting, location and composition into a consistent visual language." },
      { title: "Post-production and finishing", copy: "Select and refine approved footage and images through editing, colour, sound, graphics and final checks." },
      { title: "Production asset libraries", copy: "Deliver labelled masters and agreed derivatives in a folder structure that supports later publishing." },
    ],
    process: [
      { ...discover, copy: "We review the product, audience, claim substantiation, creative references, channels, deadlines and intended asset use." },
      { ...strategize, copy: "We agree the treatment, shot list, formats, crew needs, schedule, budget assumptions, approvals and rights before booking." },
      { ...execute, copy: "The production team follows the approved plan, manages shoot-day decisions and records the agreed material." },
      { ...optimize, copy: "We quality-check selects, aspect ratios, captions or supers and delivery specifications before the final asset handover." },
    ],
    deliverables: [
      "Approved treatment, references and production plan",
      "Shot list, schedule and agreed on-set coordination",
      "Edited photographs and selected product details",
      "Master video with agreed vertical edits and cutdowns",
      "Approved captions, supers or thumbnail variations where scoped",
      "Organised delivery library with file names and usage notes",
    ],
    measurement: "Production is evaluated against the approved brief: asset completeness, technical acceptance, message clarity, format readiness and stakeholder approval. When campaign data is available, we can review asset-level attention or response signals, while separating creative contribution from media, offer and audience effects.",
    additional: {
      title: "Budgets, approvals and usage rights",
      copy: "A production estimate should make the scope legible before the shoot. Third-party resources and usage permissions are confirmed rather than assumed.",
      points: [
        "Separate creative, crew, location, talent, props, post-production and external costs in the agreed estimate.",
        "Confirm image and footage usage by channel, territory, duration, paid placement and editing permissions.",
        "Clear music, stock, location, artwork and talent permissions before publishing or paid use.",
        "Have the client approve product claims, demonstrations, disclaimers and regulated statements before release.",
      ],
    },
    faqs: [
      { question: "Can one shoot create both stills and video?", answer: "Yes, when the treatment, crew plan, shot list and schedule account for both formats. We set priorities in advance so the production plan fits the time and budget available." },
      { question: "Do you produce only advertising films?", answer: "No. The scope can include product and lifestyle photography, branded video, short-form ads, cutdowns and post-production, depending on the brief." },
      { question: "Are paid-media and worldwide usage rights automatically included?", answer: "No. Usage, territory, duration, paid media, exclusivity and editing are agreed in writing. Third-party and talent rights can affect both cost and permitted use." },
      { question: "Can you arrange a shoot outside Dubai?", answer: "We can scope production in other UAE locations or markets after confirming permits, travel, crew availability, logistics and the production requirements." },
    ],
    related: ["models-talent-creator-collaboration", "paid-campaigns-performance-marketing", "media-publishing-pr-distribution"],
    ctaTitle: "Share the product, campaign moment and formats you need.",
  },
  "models-talent-creator-collaboration": {
    slug: "models-talent-creator-collaboration",
    name: "Models, Talent & Creator Collaboration",
    summary: "Find the right on-camera people and creators, then manage the collaboration and usage clearly.",
    headline: "Put people in the work for the right reasons.",
    description: "We match the creative brief with suitable models, presenters and creators, then coordinate the practical details around production and publishing. Audience fit, fair terms and clear permissions stay part of the decision.",
    metaTitle: "Models, Talent & Creator Collaboration | Evo Smart Technologies",
    metaDescription: "Source models, on-camera talent and creators, coordinate campaigns and clarify usage with Evo Smart Technologies.",
    image: "/tek-assets/static/c8e4a848a1d394960551d1cd367b6eda/f3a6b/highlights_img_main.png",
    imageAlt: "Model casting platform showing talent profiles and casting projects",
    accent: "violet",
    promise: "Help the brand and the people featured in its work understand the brief, the collaboration and the boundaries before they commit.",
    whyItMatters: "A casting choice affects whether a campaign feels credible to its audience. A clear selection rationale and written usage terms also protect talent, client and production team from mismatched expectations.",
    workCovers: [
      { title: "Casting direction and shortlisting", copy: "Set selection criteria for role, tone, language and audience context, then explain why each option fits." },
      { title: "Model and on-camera talent sourcing", copy: "Identify appropriate talent for product imagery, demonstrations, interviews and campaign productions." },
      { title: "Creator partnerships", copy: "Assess creator content and audience relevance against the campaign objective, values and market." },
      { title: "Influencer campaign coordination", copy: "Organise outreach, availability, briefing, review rounds and the agreed publishing schedule." },
      { title: "UGC and testimonial direction", copy: "Guide natural-feeling content while checking that testimonials and product statements remain accurate." },
      { title: "Shoot-day talent management", copy: "Coordinate call times, schedules, approved wardrobe notes and clear communication with the crew." },
      { title: "Multi-market adaptation", copy: "Plan language, casting and cultural considerations for the specific markets in scope." },
    ],
    process: [
      { ...discover, copy: "We establish the audience, concept, market, production needs, intended channels and how the material may be used." },
      { ...strategize, copy: "We write the talent profile, shortlist criteria, deliverables, approvals and usage terms for client review." },
      { ...execute, copy: "After written approval, we coordinate agreed outreach, talent, production schedules and publishing handoffs." },
      { ...optimize, copy: "We check delivered content against the brief, disclosure requirements and the permissions agreed for each placement." },
    ],
    deliverables: [
      "Casting or creator brief with selection criteria",
      "Shortlist and fit rationale for client approval",
      "Collaboration brief, deliverables and timeline",
      "Usage-rights and disclosure checklist",
      "Shoot-day or campaign coordination plan",
      "Approved asset handover and activity summary",
    ],
    measurement: "We assess delivery against the agreed brief and may review audience fit, content completion, engagement quality, link activity and campaign actions when accessible. Creator metrics are interpreted in context; they do not prove incremental sales or guarantee future reach.",
    additional: {
      title: "Permissions and fair collaboration",
      copy: "A post, a brand-owned edit and paid-media use are distinct permissions. The agreement should describe the specific rights before content is produced or amplified.",
      points: [
        "Confirm term, territory, channels, edits, paid amplification and exclusivity in writing.",
        "Agree rates, deliverables, cancellation terms and approval windows before booking.",
        "Use required partnership disclosures and preserve the creator's authentic voice within the brief.",
        "Confirm language, accent, cultural context and availability for each target market.",
      ],
    },
    faqs: [
      { question: "How do you choose a creator or model?", answer: "We start with the audience and role, then consider content quality, relevance, communication style, availability, brand suitability and the practical rights needed. Follower count is one signal, not the selection strategy." },
      { question: "Can creator content be used in paid advertising?", answer: "Only when the relevant paid usage and any required platform permissions are agreed. We specify duration, territory, edits, placement and whitelisting where applicable before launch." },
      { question: "Can you source Arabic- and English-speaking talent?", answer: "We can include language, accent and market requirements in the search, subject to availability and approved casting criteria." },
      { question: "Does the service include an exclusive talent roster?", answer: "No. Recommendations are built around each approved brief and are subject to availability and client approval." },
    ],
    related: ["media-production-product-shoots-advertisements", "social-media-community-marketing", "media-publishing-pr-distribution"],
    ctaTitle: "Tell us who the work needs to reach and where it will appear.",
  },
  "paid-campaigns-performance-marketing": {
    slug: "paid-campaigns-performance-marketing",
    name: "Paid Campaigns & Performance Marketing",
    summary: "Connect paid-channel choices, creative tests and conversion reporting to a defined business goal.",
    headline: "Give every campaign a clear job and a way to learn.",
    description: "We plan and manage paid activity around your offer, audience, budget and measurement readiness. Channel, creative and landing experience are considered together so reports can inform an actual next decision.",
    metaTitle: "Paid Campaigns & Performance Marketing | Evo Smart Technologies",
    metaDescription: "Plan paid search and social campaigns, creative tests, landing-page alignment and conversion measurement with Evo Smart Technologies.",
    image: "/tek-assets/static/audience-0094f61b660b33124d1f9a622ca755f9.png",
    imageAlt: "Mobile ecommerce experience with product and payment screens",
    accent: "blue",
    promise: "Make paid activity more accountable with a clear objective, transparent budget assumptions and an agreed optimisation rhythm.",
    whyItMatters: "High reach or low-cost clicks do not necessarily mean the campaign is reaching the right people or generating valuable demand. Results depend on the offer, creative, audience, landing journey, tracking and follow-up working together.",
    workCovers: [
      { title: "Paid media strategy", copy: "Recommend the role of paid channels, audience, funnel stage and budget approach for the objective." },
      { title: "Search campaigns", copy: "Organise intent-led search themes, ad messaging and query reviews around the offer and destination." },
      { title: "Paid social campaigns", copy: "Plan selected social audiences, placements, creative formats and campaign objectives." },
      { title: "Campaign setup and governance", copy: "Establish account access, naming, permissions, tracking checks and launch approval controls." },
      { title: "Creative and offer testing", copy: "Test useful variations in message, opening, format, proof or offer against a stated hypothesis." },
      { title: "Landing-page alignment", copy: "Review whether the post-click page supports the ad promise, communicates the next step and minimises avoidable friction." },
      { title: "Conversion measurement and reporting", copy: "Agree conversion events and report platform delivery alongside available business outcomes and data limits." },
      { title: "Campaign performance analysis", copy: "Review campaign delivery, audience and creative signals against the agreed objective, then separate platform activity from verified business outcomes." },
      { title: "Campaign-to-conversion journey", copy: "Trace the path from ad promise through landing-page content and action, identifying mismatches, friction and measurement gaps." },
      { title: "Paid search and social campaign optimisation", copy: "Use available search and social results to prioritise adjustments to budgets, targeting, creative and campaign structure without treating short-term fluctuations as proof." },
    ],
    process: [
      { ...discover, copy: "We review the business objective, customer economics, current accounts, creative inventory and tracking health." },
      { ...strategize, copy: "We propose the channel mix, budget range, campaign structure, test plan and measurement definitions." },
      { ...execute, copy: "Approved campaigns are configured, checked and launched with agreed access and change controls." },
      { ...optimize, copy: "We review spend, delivery quality and conversion signals, then document budget, creative or journey adjustments." },
    ],
    deliverables: [
      "Campaign objective and paid-channel recommendation",
      "Budget and account-structure plan",
      "Audience, search-theme and creative testing briefs",
      "Launch and conversion-tracking checklist",
      "Landing-page alignment notes",
      "Performance report with decisions and next tests",
      "Campaign-to-conversion journey review and prioritised optimisation actions",
    ],
    measurement: "Measures are selected to fit the goal and may include reach, click-through rate, cost per click, cost per qualified lead, conversion rate, acquisition cost or pipeline contribution. Reports distinguish platform-reported signals from verified business outcomes. Media spend, attribution gaps and external market factors are shown clearly; no return is promised.",
    additional: {
      title: "Budget and account clarity",
      copy: "Media investment is not silently combined with management fees. We agree who owns accounts, approvals, spend limits and access before campaigns run.",
      points: [
        "Set the media budget and management scope as separate line items.",
        "Confirm access levels, billing owner, naming and change-approval responsibilities.",
        "Define conversion events and test that the required signals are recorded before launch.",
        "Keep platform attribution and CRM or sales outcomes distinct in reporting.",
      ],
    },
    faqs: [
      { question: "Which ad platforms do you manage?", answer: "The platform mix depends on audience behaviour, objective, market, available creative and account readiness. We recommend channels after discovery rather than assuming every platform belongs in the plan." },
      { question: "Is media spend included in the agency fee?", answer: "No. The proposal separates the budget paid to platforms from the fee for strategy, setup and management." },
      { question: "Can you guarantee leads or a return on ad spend?", answer: "No. Outcomes depend on demand, offer, competition, sales handling, budget and measurement quality. We agree sensible indicators, run controlled learning and report results without guaranteeing a fixed return." },
      { question: "Can you work with our existing marketing team?", answer: "Yes. We can coordinate with internal owners and existing partners after responsibilities, approval paths and account access are made clear." },
      { question: "How do you decide what to optimise?", answer: "We review available campaign and conversion evidence against the agreed objective, check measurement limitations and prioritise changes that can be assessed. We do not treat short-term platform fluctuations as guaranteed indicators of future results." },
    ],
    related: ["brand-marketing-strategy", "seo-ai-search-visibility", "media-production-product-shoots-advertisements"],
    ctaTitle: "Bring your objective, current campaigns and measurement questions.",
  },
  "seo-ai-search-visibility": {
    slug: "seo-ai-search-visibility",
    name: "SEO & AI Search Visibility",
    summary: "Strengthen technical access, useful content and discovery signals across search experiences.",
    headline: "Help the right people understand and find your expertise.",
    description: "We connect technical SEO, search-intent mapping and helpful content with practical AI readiness. The work improves clarity and discoverability without promising rankings, AI citations or platform inclusion.",
    metaTitle: "SEO & AI Search Visibility Services | Evo Smart Technologies",
    metaDescription: "Improve technical SEO, search-intent content, local visibility and AI search readiness with Evo Smart Technologies.",
    image: "/tek-assets/static/5f28c921caa80823f8680d440cfebe61/81bf4/search_img.webp",
    imageAlt: "Searchable job listings displayed in a website interface",
    accent: "violet",
    promise: "Make your website easier to crawl, understand and trust, with relevant information designed around real customer questions.",
    whyItMatters: "Search discovery depends on technical accessibility, useful answers, clear page relationships and trustworthy facts. New AI-led experiences add formats, but they do not remove the need for accurate information and sound site foundations.",
    workCovers: [
      { title: "Technical SEO audit", copy: "Review crawlability, indexation, rendering, site structure, performance and priority technical issues." },
      { title: "Search-intent and content mapping", copy: "Connect audience questions and query themes to useful pages across discovery and decision stages." },
      { title: "On-page and internal-link optimisation", copy: "Improve page titles, headings, metadata, clarity and relevant internal pathways." },
      { title: "Content strategy and production", copy: "Prioritise or create service, location and explanatory content that answers a genuine audience need." },
      { title: "Local and regional SEO", copy: "Strengthen relevant location signals and information for the agreed Dubai, UAE or regional market." },
      { title: "AI implementation", copy: "Identify bounded uses of AI in content or analysis workflows, with review, privacy and accuracy controls." },
      { title: "AI search visibility readiness", copy: "Improve factual consistency, entity information and answer-friendly page structure for emerging discovery journeys." },
      { title: "Platform discovery presence", copy: "Assess appropriate directory or platform presence where eligibility, access and platform rules allow." },
    ],
    process: [
      { ...discover, copy: "We inspect the site, search data, current content, technical setup and the audiences and markets in scope." },
      { ...strategize, copy: "We rank technical and editorial actions by user value, effort, dependencies and available evidence." },
      { ...execute, copy: "We implement or brief approved fixes and content, then check pages and tracking after release." },
      { ...optimize, copy: "We monitor indexing, query patterns, organic visits and enquiry quality while separating our work from search-platform changes." },
    ],
    deliverables: [
      "Technical findings with a prioritised action backlog",
      "Search-intent map and page opportunity recommendations",
      "On-page and internal-link improvement plan",
      "Content briefs or agreed publish-ready content",
      "Local visibility and platform presence review",
      "AI workflow, accuracy and governance recommendations",
    ],
    measurement: "Depending on access and goals, we can track indexing, technical health, relevant organic sessions, search themes, qualified actions, content engagement and local profile activity. AI answer features may offer limited or inconsistent reporting, and neither visibility nor ranking is under our control.",
    additional: {
      title: "Search visibility without false guarantees",
      copy: "Search engines and AI platforms decide what they show and how it is presented. Our work focuses on the site and information signals Evo and the client can actually improve.",
      points: [
        "No promise of a specific Google position, AI Overview appearance, citation or traffic increase.",
        "AI-assisted research or drafting needs factual verification, originality checks and human approval.",
        "Platform profiles are only recommended where the brand meets real eligibility and access requirements.",
      ],
    },
    faqs: [
      { question: "Can you guarantee a place in AI answers or a first-page ranking?", answer: "No. We can improve technical foundations and the quality and clarity of information, but search and AI platforms control their results and may change them without notice." },
      { question: "How long does SEO take?", answer: "Timing varies with the site's starting condition, competition, implementation speed, content quality and search changes. Some technical corrections can be completed quickly; meaningful visibility trends generally need sustained observation." },
      { question: "Will AI generate and publish our SEO content automatically?", answer: "No. AI can support defined research and drafting tasks, but accuracy, originality, brand suitability and compliance need human review and approval before publishing." },
      { question: "Do you cover local SEO for Dubai and the UAE?", answer: "Yes, where local search is relevant. We can review location information, page structure and eligible profiles for the markets in the agreed scope." },
    ],
    related: ["brand-marketing-strategy", "paid-campaigns-performance-marketing", "media-publishing-pr-distribution"],
    ctaTitle: "Let's find the technical and content barriers to discovery.",
  },
  "social-media-community-marketing": {
    slug: "social-media-community-marketing",
    name: "Social Media & Community Marketing",
    summary: "Give each social channel a role, a consistent content rhythm and a clear community response plan.",
    headline: "Build a social presence people can recognise and respond to.",
    description: "We shape channel strategy, useful publishing and community guidelines around your audience and team capacity. Scope can range from a practical content system to coordinated monthly channel support.",
    metaTitle: "Social Media & Community Marketing | Evo Smart Technologies",
    metaDescription: "Plan social channels, content pillars, publishing, community guidelines and reporting with Evo Smart Technologies.",
    image: "/tek-assets/static/8f56956af7683b910d14cf85ebe1a1ed/9a614/content-squad.webp",
    imageAlt: "AI-assisted content writing interface for planning and publishing",
    accent: "coral",
    promise: "Make social activity more coherent for your audience and more manageable for the people who run it.",
    whyItMatters: "A posting schedule without channel roles or response guidance can create busywork and inconsistent customer experiences. A shared plan helps the team know what to publish, how to respond and when a conversation needs another owner.",
    workCovers: [
      { title: "Channel strategy", copy: "Assign a practical role to each selected channel based on audience, business purpose and team capacity." },
      { title: "Content pillars", copy: "Set repeatable themes that connect customer interests with what the brand can credibly contribute." },
      { title: "Content calendars", copy: "Plan topics, formats, campaign moments, owners and approvals in a usable publishing rhythm." },
      { title: "Copywriting and creative direction", copy: "Develop channel-aware captions, prompts and creative briefs that preserve the brand's voice." },
      { title: "Social assets", copy: "Create or coordinate agreed platform-ready graphics, short-form content and campaign materials." },
      { title: "Publishing coordination", copy: "Organise approved content, platform specifications, scheduling and publishing handoffs." },
      { title: "Message triage", copy: "Sort common questions, service requests and sensitive messages into agreed response and escalation paths." },
      { title: "Community prompts", copy: "Use relevant questions and participation prompts to invite useful conversation rather than empty engagement." },
      { title: "Escalation rules", copy: "Document who handles complaints, safety concerns, personal data or issues needing a specialist response." },
      { title: "Performance reporting", copy: "Review agreed content and audience signals and turn them into practical next-month recommendations." },
      { title: "Email campaign support", copy: "Coordinate related email themes or content handoffs when included in the agreed channel plan." },
    ],
    process: [
      { ...discover, copy: "We review your audience, channels, existing content, available analytics, internal owners and response constraints." },
      { ...strategize, copy: "We agree channel roles, content pillars, calendar rhythm, tone, approval steps and community boundaries." },
      { ...execute, copy: "We produce or coordinate approved content and publishing, with clear handoffs for community messages and escalations." },
      { ...optimize, copy: "We review content resonance and community themes, then adjust the calendar and recommendations against the agreed goal." },
    ],
    deliverables: [
      "Channel audit and recommended role for each platform",
      "Content pillars, voice notes and campaign themes",
      "Monthly calendar with captions and creative direction",
      "Agreed social assets and publishing coordination",
      "Community response guide, triage rules and escalation map",
      "Performance report with learnings and next steps",
      "Email campaign support notes where included in scope",
    ],
    measurement: "We can report on relevant reach, video completion, saves, shares, meaningful conversation, referral actions and agreed enquiry signals. Platform analytics and attribution are imperfect; reporting will distinguish observable activity from business outcomes and use only data available to the team.",
    additional: {
      title: "Community boundaries are part of the plan",
      copy: "Response support is scoped to specific channels, hours, languages and escalation owners. A social content programme does not imply continuous monitoring or a guaranteed response time.",
      points: [
        "Agree operating hours, response windows and who owns messages outside those hours.",
        "Define which questions can use approved answers and which need client review.",
        "Route sensitive, safety-related or personal-data issues to an authorised client contact.",
      ],
    },
    faqs: [
      { question: "Does community management mean every message gets an immediate reply?", answer: "No. The service follows the agreed channels, coverage windows, languages and response rules. We do not imply 24/7 monitoring; sensitive issues are escalated to the named client owner." },
      { question: "Can you create the social content as well as plan it?", answer: "Yes. Strategy, captions, creative direction, assets and publishing coordination can be combined. Volume, formats, production and approval rounds are agreed before work begins." },
      { question: "Can social media support an email campaign?", answer: "Yes. We can align themes and calls to action with an email plan when that support is included in scope. List ownership, consent and sending access remain with the client." },
      { question: "Do you guarantee follower growth or viral reach?", answer: "No. Audience response depends on creative relevance, distribution, platform behaviour and other factors. We focus on a consistent system and transparent learning rather than guaranteed numbers." },
    ],
    related: ["media-production-product-shoots-advertisements", "paid-campaigns-performance-marketing", "media-publishing-pr-distribution"],
    ctaTitle: "Tell us what your audience needs from your social channels.",
  },
  "media-publishing-pr-distribution": {
    slug: "media-publishing-pr-distribution",
    name: "Media Publishing, PR & Distribution",
    summary: "Coordinate owned, paid, earned and partner distribution around an approved story.",
    headline: "Put a credible story in the channels suited to its purpose.",
    description: "We turn approved messages into a practical publishing and outreach plan. Channel roles, evidence, approvals and disclosure stay visible so paid promotion is never confused with independent coverage.",
    metaTitle: "Media Publishing, PR & Distribution | Evo Smart Technologies",
    metaDescription: "Coordinate publishing strategy, PR story development, media outreach and distribution with Evo Smart Technologies.",
    image: "/tek-assets/static/True-Vine-Media-44f541e5c9dda05cefadfa0ff98d6b4d.webp",
    imageAlt: "True Vine community website displayed across desktop and mobile",
    accent: "blue",
    promise: "Help every approved story reach the channels it is suited to, with a clear distinction between what the brand owns, buys and earns.",
    whyItMatters: "A finished asset is not a distribution plan. Editorial outreach, paid placements and brand-owned publishing have different decision-makers, costs and disclosure rules; treating them as one can mislead stakeholders and audiences.",
    workCovers: [
      { title: "Channel and publishing strategy", copy: "Map the audience, objective, story format, timing, approvals and suitable channels." },
      { title: "Owned-channel publishing", copy: "Prepare agreed website, newsroom, email and social materials for channels the client controls." },
      { title: "Paid-media distribution", copy: "Adapt approved content for sponsored placements with budget, labelling and ownership made clear." },
      { title: "PR story development", copy: "Shape a substantiated story angle, key messages, press material and spokesperson preparation." },
      { title: "Media list and outreach planning", copy: "Identify relevant publishers, editors or partner contacts and plan a documented outreach sequence." },
      { title: "Press kit and newsroom assets", copy: "Organise approved releases, facts, imagery, biographies and links for media use." },
      { title: "Creator and partner amplification", copy: "Coordinate agreed sharing with partners or creators, including required disclosure and asset handoffs." },
      { title: "Monitoring and reporting", copy: "Record outreach, responses, live links and agreed activity indicators without implying control over editorial decisions." },
    ],
    process: [
      { ...discover, copy: "We examine the story, supporting evidence, audience, market, timing, risk and approval requirements." },
      { ...strategize, copy: "We select owned, paid and earned roles, agree priority outlets and channels, and establish review and disclosure rules." },
      { ...execute, copy: "We prepare approved assets, coordinate publishing and outreach, and keep activity and responses documented." },
      { ...optimize, copy: "We report confirmed placements and useful signals, then refine the angle or distribution plan for future activity." },
    ],
    deliverables: [
      "Channel map and publishing sequence",
      "Press release, story angle or approved media pitch",
      "Press kit with agreed facts, images and spokesperson materials",
      "Owned-channel copy and paid-media variants where scoped",
      "Creator or partner amplification brief",
      "Outreach tracker and activity report",
    ],
    measurement: "We report the activity that can be verified, such as owned content published, paid delivery, outreach responses, confirmed links and agreed audience actions. Earned coverage, sentiment and editorial inclusion are controlled by third parties and cannot be promised.",
    additional: {
      title: "PR governance and disclosure",
      copy: "A clear approval chain protects factual accuracy and the relationship between the brand and the people it contacts.",
      points: [
        "Client approval is required for claims, quotes, embargoes, sensitive language and spokesperson statements.",
        "Label sponsorship and paid creator activity according to applicable rules and platform requirements.",
        "Keep sponsored placements separate from independent editorial coverage in reports.",
        "Agree who can comment publicly and how corrections or urgent issues will be handled.",
      ],
    },
    faqs: [
      { question: "Can you guarantee media coverage or a specific article?", answer: "No. Editors and publishers make independent decisions. We can improve the story, materials, targeting and follow-up, and report confirmed outcomes honestly." },
      { question: "What is the difference between paid, earned and owned media?", answer: "Owned media is published on channels the brand controls. Paid media is purchased placement. Earned media is independent coverage or conversation that the brand cannot buy or direct as editorial content." },
      { question: "Can this service support a regional launch?", answer: "Yes. The plan can cover agreed UAE, GCC or other markets after confirming relevant languages, timing, outlet fit, budget and approval owners." },
      { question: "Can paid distribution support PR activity?", answer: "Yes, when it has a clear audience and budget role. Paid amplification remains labelled and reported separately from earned editorial coverage." },
    ],
    related: ["media-production-product-shoots-advertisements", "paid-campaigns-performance-marketing", "social-media-community-marketing"],
    ctaTitle: "Share the story, proof points and channels you want to reach.",
  },
  "ai-automation-customer-relationships": {
    slug: "ai-automation-customer-relationships",
    name: "AI Automation & Customer Relationships",
    summary: "Design accountable customer workflows for enquiry handling, follow-up, routing and CRM use.",
    headline: "Make customer follow-up more consistent without losing the human handoff.",
    description: "We map how enquiries move through your business, identify practical automation opportunities and document the rules a system should follow. The work begins with approved information, privacy needs and accountable owners—not a chatbot for its own sake.",
    metaTitle: "AI Automation & Customer Relationships | Evo Smart Technologies",
    metaDescription: "Map customer journeys, lead routing, CRM and email or WhatsApp automation workflows with Evo Smart Technologies.",
    image: "/tek-assets/static/ai-analysis-front-7845830311d9e82526baea4c819be1b6.webp",
    imageAlt: "AI assistant interface showing customer conversations and workflow insights",
    accent: "violet",
    promise: "Design customer workflows that reduce avoidable friction while keeping decisions, data access and escalation accountable.",
    whyItMatters: "Automation can speed up routine steps but can also repeat incorrect information, lose context or leave a customer without a responsible contact. Mapping the journey and defining human review first helps teams choose where automation is appropriate.",
    workCovers: [
      { title: "Customer-journey mapping", copy: "Trace the customer path from first contact to resolution and identify delays, duplicated steps and moments needing a person." },
      { title: "Enquiry and lead-flow review", copy: "Review how enquiries arrive, what information is collected and how ownership moves between teams." },
      { title: "Approved knowledge and tone guidelines", copy: "Organise verified source information, response boundaries and the tone an assistant or workflow may use." },
      { title: "FAQ and prompt design", copy: "Draft bounded FAQ responses and prompt patterns that cite approved material and recognise uncertainty." },
      { title: "Lead routing", copy: "Define routing conditions, ownership, business-hour rules and fallback paths for incomplete or sensitive enquiries." },
      { title: "Follow-up sequences", copy: "Plan consent-aware follow-ups with timing, stop conditions, message purpose and owner visibility." },
      { title: "CRM recommendations", copy: "Identify fields, stages, handoffs and reporting needs that support the proposed workflow." },
      { title: "Email and WhatsApp workflow concepts", copy: "Map practical messaging scenarios, approved templates, opt-out paths and human escalation." },
      { title: "Dashboard requirements", copy: "Specify the status, operational and quality signals a team needs to understand activity." },
      { title: "Quality checks", copy: "Define test cases, exception review and ongoing checks for accuracy, routing and message behaviour." },
      { title: "Operating documentation", copy: "Document workflow rules, responsibilities, update steps, limitations and incident handling." },
      { title: "Customer experience optimisation", copy: "Prioritise practical improvements to customer information, forms, acknowledgements and handoffs using journey findings and available feedback." },
      { title: "AI-assisted customer support", copy: "Scope bounded support tasks around approved knowledge, clear response limits, quality checks and a human route for uncertain or sensitive requests." },
    ],
    process: [
      { ...discover, copy: "We map current customer journeys, enquiry sources, CRM fields, team responsibilities, consent and known failure points." },
      { ...strategize, copy: "We choose bounded use cases, approved knowledge, routing rules, data requirements and human handoff conditions." },
      { ...execute, copy: "We document requirements and workflow concepts, and coordinate implementation only within the systems and access agreed." },
      { ...optimize, copy: "We test routine and edge cases, review accuracy and handoffs, and define an owner and schedule for ongoing maintenance." },
    ],
    deliverables: [
      "Current-state journey and lead-flow map",
      "Prioritised automation opportunities and exclusions",
      "Approved knowledge, response and tone requirements",
      "Workflow diagrams for routing and follow-up",
      "CRM fields, dashboard and integration requirements",
      "Test scenarios, quality checks and escalation rules",
      "Operating guide with ownership and maintenance steps",
      "Customer-support use cases, response boundaries and human-escalation requirements",
    ],
    measurement: "Where systems expose reliable data, we can assess first-response time, correct routing, workflow completion, handoff rate, error patterns and customer follow-up outcomes. Automation should not be judged by message volume alone; baseline, consent, data quality and human review remain part of the measurement plan.",
    additional: {
      title: "AI workflow ownership and safeguards",
      copy: "Automation must operate within approved information, privacy obligations and clear human ownership. A workflow concept does not imply a deployed production integration.",
      points: [
        "Use authorised, maintained source information and identify when a response cannot be supported.",
        "Keep people available for complaints, unusual cases, sensitive data and decisions outside the approved workflow.",
        "Review access, retention, consent, opt-out and vendor requirements before processing customer data.",
        "Agree the responsibilities of the client, Evo and any technology partner before implementation.",
        "Confirm API availability and account access, then test integrations in the client environment before describing them as working.",
        "Scope implementation, subscriptions, API usage and messaging costs separately.",
        "Assign owners for testing, knowledge updates, exception review and system changes.",
      ],
    },
    faqs: [
      { question: "Will Evo automatically connect our CRM, email and WhatsApp?", answer: "The first step is to map requirements and check platform capability, permissions and privacy needs. We confirm client and technology-partner roles before implementation, and scope build, subscriptions, API usage and messaging costs separately." },
      { question: "Can an AI assistant answer every customer question?", answer: "No. The workflow should be limited to approved information and designed to state uncertainty or hand a conversation to a person when context is missing or the request is sensitive." },
      { question: "How do you protect customer data in an automation plan?", answer: "We identify data involved, access roles, consent and retention needs as requirements for client and vendor review. Production workflows should not use customer data until the appropriate technical and legal controls are confirmed." },
      { question: "What happens when an automation fails or routes a lead incorrectly?", answer: "The design includes exception signals, an accountable owner and a human recovery path. Testing should cover common, incomplete and edge-case inputs before a workflow is relied on." },
      { question: "Can AI-assisted support resolve every customer request?", answer: "No. Support workflows should stay within approved information and route uncertain, sensitive or out-of-scope requests to a responsible person. Testing and ongoing review are part of the design." },
    ],
    related: ["brand-marketing-strategy", "social-media-community-marketing", "paid-campaigns-performance-marketing"],
    ctaTitle: "Let's map the customer handoffs before automating them.",
  },
};

export const serviceHubList = Object.values(serviceHubPages);
export const serviceHubSlugs = Object.keys(serviceHubPages) as ServiceHubSlug[];
