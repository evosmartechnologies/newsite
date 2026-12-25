export type ServiceSlug =
  | "brand-strategy-identity"
  | "web-design-development"
  | "seo-digital-marketing"
  | "content-marketing"
  | "influencer-marketing"
  | "talent-management"
  | "photography-video-production";

export type ServiceContent = {
  slug: ServiceSlug;
  shortName: string;
  menuLabel: string;
  eyebrow: string;
  title: string;
  description: string;
  metaTitle: string;
  metaDescription: string;
  image: string;
  imageAlt: string;
  secondaryImage: string;
  secondaryImageAlt: string;
  accent: "lime" | "violet" | "coral" | "blue";
  heroNote: string;
  metrics: { value: string; label: string }[];
  introTitle: string;
  introCopy: string;
  introPoints: string[];
  capabilitiesTitle: string;
  capabilitiesCopy: string;
  capabilities: { title: string; copy: string }[];
  featureEyebrow: string;
  featureTitle: string;
  featureCopy: string;
  featureItems: { title: string; copy: string }[];
  processTitle: string;
  process: { title: string; copy: string }[];
  showcase: {
    label: string;
    title: string;
    copy: string;
    image: string;
    imageAlt: string;
    tags: string[];
    outcome: string;
  };
  faqs: { question: string; answer: string }[];
  ctaTitle: string;
  related: ServiceSlug[];
};

export const servicePages: Record<ServiceSlug, ServiceContent> = {
  "brand-strategy-identity": {
    slug: "brand-strategy-identity",
    shortName: "Brand Strategy & Identity",
    menuLabel: "Positioning, identity and brand systems",
    eyebrow: "Brand Strategy & Identity",
    title: "Be the brand they remember for the right reasons.",
    description: "We turn business ambition into a sharp position, a distinctive identity and a practical brand system that gives every interaction meaning.",
    metaTitle: "Brand Strategy and Identity Services | Evo Smart Technologies",
    metaDescription: "Build a clearer brand position and a practical visual identity with Evo Smart Technologies. Strategy, messaging and design for growing businesses.",
    image: "/images/studio/service-strategy.webp",
    imageAlt: "Mobile content studio representing a connected brand identity system",
    secondaryImage: "/images/studio/process-plan.webp",
    secondaryImageAlt: "Creative team developing a brand strategy together",
    accent: "lime",
    heroNote: "Strategy before style. Meaning in every detail.",
    metrics: [{ value: "01", label: "Clear market position" }, { value: "360°", label: "Connected brand system" }, { value: "∞", label: "Room to evolve" }],
    introTitle: "A logo can identify you. A brand makes people choose you.",
    introCopy: "The strongest brands know exactly what they stand for and how to express it. We connect commercial strategy with creative distinction, so your brand feels coherent in the boardroom, on a phone screen and everywhere in between.",
    introPoints: ["A position your whole business can rally behind", "An identity built for recognition, not decoration", "Tools your internal team can use with confidence"],
    capabilitiesTitle: "From first insight to a complete brand world.",
    capabilitiesCopy: "Start at the beginning, untangle an existing brand, or build the system your next stage of growth demands.",
    capabilities: [
      { title: "Research & discovery", copy: "Stakeholder interviews, audience context, category review and cultural signals that reveal the real opportunity." },
      { title: "Positioning & proposition", copy: "A focused promise, reasons to believe and a practical value proposition that separates you from the noise." },
      { title: "Naming & verbal identity", copy: "Names, brand voice, messaging hierarchy and story frameworks that sound unmistakably like you." },
      { title: "Visual identity", copy: "Logo, colour, typography, imagery and graphic language designed as one recognisable creative system." },
      { title: "Brand architecture", copy: "Clear relationships between offers, sub-brands and portfolios so customers can navigate with ease." },
      { title: "Guidelines & activation", copy: "Useful standards, templates and rollout support that turn the new brand into everyday practice." },
    ],
    featureEyebrow: "The Evo brand framework",
    featureTitle: "One north star. Three connected layers.",
    featureCopy: "We make strategy tangible by connecting what your brand believes, what it says and how it shows up. Each layer informs the next—nothing exists in isolation.",
    featureItems: [{ title: "Core", copy: "Purpose, ambition, values and the commercial truth behind the brand." }, { title: "Character", copy: "Personality, voice and creative principles that make the brand human." }, { title: "Expression", copy: "Identity, messaging and experiences that create recognition in the real world." }],
    processTitle: "Rigorous where it matters. Collaborative throughout.",
    process: [{ title: "Immerse", copy: "We listen, audit and investigate to understand your business beyond the brief." }, { title: "Define", copy: "We agree the strategic opportunity and translate it into a focused creative brief." }, { title: "Create", copy: "We explore distinctive routes, test the strongest system and refine it together." }, { title: "Activate", copy: "We document, deliver and help your team bring the brand to life consistently." }],
    showcase: { label: "Illustrative brand direction", title: "Daybreak Coffee", copy: "A neighbourhood coffee concept built around the optimism of a fresh start. Warm art direction, direct language and a flexible identity turn an everyday ritual into a recognisable brand world.", image: "/images/case-studies/coffee.webp", imageAlt: "Daybreak Coffee brand and mobile ordering concept", tags: ["Positioning", "Identity", "Art direction"], outcome: "From a product people buy to a ritual people belong to." },
    faqs: [
      { question: "Can you refresh our identity without changing our name?", answer: "Yes. A rebrand does not have to mean starting over. We can retain valuable brand equity while sharpening your positioning, messaging and visual system for the next stage of the business." },
      { question: "What will we receive at the end of a brand project?", answer: "Deliverables are scoped to your needs and can include strategy, messaging, logo files, colour and type systems, image direction, templates and practical brand guidelines. You receive organised, usable assets—not just a presentation." },
      { question: "How involved will our team be?", answer: "We involve key stakeholders at the moments that shape decisions: discovery, strategic alignment, creative reviews and final approval. This keeps the process collaborative without creating design by committee." },
      { question: "How long does a brand strategy and identity project take?", answer: "Timing depends on the scope, research needs and number of decision-makers. We map clear milestones for discovery, strategy, creative development and handover before the project begins." },
      { question: "Can you build a brand identity for a new business?", answer: "Yes. We help new businesses define their position, story, voice and visual identity together, giving the team a practical foundation for launch and future growth." },
      { question: "Do you provide brand guidelines and launch support?", answer: "Yes. We can create usable brand guidelines, templates and rollout assets, then help your team apply the new identity consistently across digital, print and campaign touchpoints." },
    ],
    ctaTitle: "Ready to give your ambition a brand of its own?",
    related: ["web-design-development", "photography-video-production", "content-marketing"],
  },
  "web-design-development": {
    slug: "web-design-development",
    shortName: "Web Design & Development",
    menuLabel: "Websites, commerce and digital products",
    eyebrow: "Web Design & Development",
    title: "Digital experiences that feel effortless—and work harder.",
    description: "We design and build fast, accessible websites where sharp storytelling, intuitive journeys and dependable technology turn attention into action.",
    metaTitle: "Web Design and Development Services | Evo Smart Technologies",
    metaDescription: "Plan, design and build a responsive business website with Evo. Clear messaging, thoughtful user journeys and a practical path to enquiry.",
    image: "/images/services/commerce.webp",
    imageAlt: "Layered translucent forms representing a flexible digital design system",
    secondaryImage: "/images/case-studies/retail.webp",
    secondaryImageAlt: "Mobile retail interface demonstrating an intuitive shopping journey",
    accent: "violet",
    heroNote: "Built for people. Engineered for momentum.",
    metrics: [{ value: "100%", label: "Responsive by design" }, { value: "AA", label: "Accessibility ambition" }, { value: "SEO", label: "Built into the foundation" }],
    introTitle: "Your website should be your hardest-working brand touchpoint.",
    introCopy: "A beautiful interface is only the beginning. We align content, design and engineering around the decisions your customers need to make—then remove the friction that gets in their way.",
    introPoints: ["Clear journeys grounded in real user intent", "Reusable systems that make future growth easier", "Performance and measurement considered from day one"],
    capabilitiesTitle: "Design and engineering, at the same table.",
    capabilitiesCopy: "A joined-up team means fewer handoffs, stronger decisions and a finished experience that preserves the original idea.",
    capabilities: [
      { title: "Experience strategy", copy: "Audience journeys, site objectives, analytics review and a clear definition of what the experience must achieve." },
      { title: "UX & information architecture", copy: "Logical structures, user flows and prototypes that make complex offers easy to understand and navigate." },
      { title: "UI & design systems", copy: "Distinctive responsive interfaces, reusable components and interaction states built around your brand." },
      { title: "Web development", copy: "Modern front-end engineering with clean code, flexible content management and thoughtful integrations." },
      { title: "E-commerce experiences", copy: "Product discovery, merchandising and checkout journeys designed to make buying feel simple and confident." },
      { title: "Optimisation & support", copy: "Quality assurance, analytics, performance improvements and an iterative roadmap after launch." },
    ],
    featureEyebrow: "Designed for the whole journey",
    featureTitle: "Every screen has a job to do.",
    featureCopy: "We prototype the moments that matter before polishing the surface. That means testing navigation, content hierarchy and conversion paths early—when better decisions cost less.",
    featureItems: [{ title: "Discover", copy: "Search-friendly structures and clear entry points help the right people find what they need." }, { title: "Decide", copy: "Useful proof, focused content and intuitive comparison remove uncertainty." }, { title: "Act", copy: "Visible next steps, accessible forms and considered micro-interactions make action easy." }],
    processTitle: "From blank canvas to confident launch.",
    process: [{ title: "Align", copy: "We define audiences, requirements, success measures and technical constraints." }, { title: "Prototype", copy: "We map the architecture and test key journeys in a tangible, clickable form." }, { title: "Design & build", copy: "Interface and engineering progress together with regular reviews and quality checks." }, { title: "Launch & evolve", copy: "We test across devices, support deployment and turn real behaviour into improvements." }],
    showcase: { label: "Illustrative commerce concept", title: "Everyday Market", copy: "A mobile-first retail direction that makes everyday essentials easier to discover. Category cues, useful product information and a short path to purchase create a calmer shopping experience.", image: "/images/case-studies/retail.webp", imageAlt: "Everyday Market mobile grocery shopping concept", tags: ["UX strategy", "UI design", "Commerce"], outcome: "Less searching. More confident decisions." },
    faqs: [
      { question: "Will the website work well on mobile and tablets?", answer: "Yes. Layouts, navigation, imagery and interactions are designed and tested responsively across modern mobile, tablet and desktop breakpoints. Mobile behaviour is considered from the start, not adapted as an afterthought." },
      { question: "Can our team update content after launch?", answer: "Yes. We can build around a suitable content management workflow and reusable page sections, with a clear handover so your team can publish routine updates without relying on developers." },
      { question: "Do you also handle SEO and analytics?", answer: "We include technical SEO foundations, semantic structure, metadata and measurement planning in the web scope. Ongoing search growth and campaign optimisation are available through our SEO & Digital Marketing team." },
      { question: "How much does website design and development cost?", answer: "The cost depends on the site's size, design requirements, content needs, integrations and features such as e-commerce. We define the scope first, then provide a clear estimate with deliverables and milestones." },
      { question: "Can you redesign a website without harming its SEO?", answer: "We plan a redesign around the existing search value: reviewing URLs, content, metadata and redirects before launch, then checking technical SEO after release. Search performance can still change, so we monitor it carefully rather than promise a fixed result." },
      { question: "Do you build e-commerce and content-managed websites?", answer: "Yes. We create e-commerce and CMS websites using a platform suited to your catalogue, team and future plans, with clear editing workflows and a considered customer journey." },
    ],
    ctaTitle: "Let’s build a website that moves your business forward.",
    related: ["brand-strategy-identity", "seo-digital-marketing", "content-marketing"],
  },
  "seo-digital-marketing": {
    slug: "seo-digital-marketing",
    shortName: "SEO & Digital Marketing",
    menuLabel: "Search, paid media and growth",
    eyebrow: "SEO & Digital Marketing",
    title: "Turn search intent into sustainable demand.",
    description: "We connect technical SEO, useful content, paid media and conversion insight into one measurable growth programme—built around business value, not vanity metrics.",
    metaTitle: "SEO and Digital Marketing Services | Evo Smart Technologies",
    metaDescription: "Improve your search visibility and reach relevant audiences with SEO, paid campaigns, landing pages and digital marketing support from Evo.",
    image: "/images/services/marketing.webp",
    imageAlt: "Translucent digital forms representing connected marketing channels",
    secondaryImage: "/images/studio/service-marketing.webp",
    secondaryImageAlt: "Creative campaign planning and social media direction",
    accent: "blue",
    heroNote: "Find the signal. Build the momentum.",
    metrics: [{ value: "Full", label: "Funnel perspective" }, { value: "01", label: "Connected growth plan" }, { value: "Always", label: "Learning and improving" }],
    introTitle: "Visibility is useful. Relevant demand is better.",
    introCopy: "Ranking and reach matter only when they create the right next action. Our growth team starts with your commercial model and customer intent, then builds a channel mix that earns attention and converts it responsibly.",
    introPoints: ["Search strategies mapped to real customer questions", "Campaign decisions backed by clean measurement", "A balance of quick learning and long-term organic value"],
    capabilitiesTitle: "An integrated engine for discovery and demand.",
    capabilitiesCopy: "Use one specialist workstream or connect the full system. Every channel shares the same audience understanding and commercial objective.",
    capabilities: [
      { title: "Technical SEO", copy: "Crawlability, indexation, site architecture, structured data and performance improvements that strengthen the foundation." },
      { title: "Search & content strategy", copy: "Intent research, topic opportunities and editorial roadmaps aligned to the questions buyers actually ask." },
      { title: "Paid search & media", copy: "Focused campaign structures, creative testing and budget management across relevant acquisition channels." },
      { title: "Social media campaigns", copy: "Channel-native ideas and paid social programmes that connect brand storytelling with response." },
      { title: "Analytics & insight", copy: "Measurement planning, conversion events and clear reporting that explains what changed and why it matters." },
      { title: "Conversion optimisation", copy: "Journey analysis, landing-page experiments and practical improvements that help more visits become valuable actions." },
    ],
    featureEyebrow: "The growth loop",
    featureTitle: "Measure to learn. Learn to improve.",
    featureCopy: "Our reporting is a decision tool, not a monthly archive. We combine channel signals with commercial outcomes, identify the most useful next move and feed that learning back into the work.",
    featureItems: [{ title: "Observe", copy: "Understand demand, behaviour, acquisition cost and conversion quality." }, { title: "Prioritise", copy: "Focus on opportunities with a clear hypothesis and potential business value." }, { title: "Compound", copy: "Scale proven ideas and turn campaign learning into durable organic growth." }],
    processTitle: "A growth programme with a clear operating rhythm.",
    process: [{ title: "Diagnose", copy: "We audit the technical foundation, channel performance, customer journeys and data quality." }, { title: "Focus", copy: "We agree priority audiences, opportunities, budgets and meaningful success measures." }, { title: "Activate", copy: "We ship fixes, content and campaigns in coordinated, manageable sprints." }, { title: "Optimise", copy: "We review outcomes, run experiments and direct effort toward the strongest signals." }],
    showcase: { label: "Illustrative growth direction", title: "Move Studio", copy: "A wellness acquisition concept connecting high-intent search content with an energetic social campaign. Each channel answers a different audience need while leading toward one clear trial journey.", image: "/images/studio/hero-fitness.webp", imageAlt: "Move Studio fitness campaign concept in a training space", tags: ["Search strategy", "Paid social", "CRO"], outcome: "One customer journey, supported at every stage." },
    faqs: [
      { question: "How quickly can SEO produce results?", answer: "Technical fixes can create early improvements, but sustainable organic growth usually builds over several months and depends on your starting point, competition and publishing capacity. We set expectations after an audit rather than promise arbitrary rankings or dates." },
      { question: "Do you require a fixed media budget?", answer: "No single budget fits every business. We recommend a test budget based on your audience, category, economics and learning objectives. Media spend is always separated clearly from management fees." },
      { question: "What will reporting include?", answer: "Reporting focuses on agreed commercial and customer outcomes, supported by channel metrics. We explain movement, insights and next actions clearly, with access to the underlying measurement wherever practical." },
      { question: "What do SEO and digital marketing services include?", answer: "Depending on your goals, a programme can include technical SEO, search and content strategy, paid media, analytics and conversion optimisation—connected by shared audiences and business measures." },
      { question: "Can SEO and paid media work together?", answer: "Yes. Paid campaigns can help test messaging and demand while SEO builds long-term visibility. We use what each channel learns to make the wider acquisition plan more useful." },
      { question: "Can an SEO agency guarantee first-page Google rankings?", answer: "No responsible agency can guarantee a specific ranking or date. We focus on sound technical work, relevant content and transparent measurement, then explain progress and opportunities as search behaviour changes." },
    ],
    ctaTitle: "Ready to turn marketing activity into measurable momentum?",
    related: ["content-marketing", "web-design-development", "influencer-marketing"],
  },
  "content-marketing": {
    slug: "content-marketing",
    shortName: "Content Marketing",
    menuLabel: "Editorial, campaigns and social content",
    eyebrow: "Content Marketing",
    title: "Make content people choose to spend time with.",
    description: "We shape editorial strategies and channel-native stories that make your expertise useful, your personality recognisable and your brand part of the conversation.",
    metaTitle: "Content Marketing Services | Evo Smart Technologies",
    metaDescription: "Plan and produce useful content that answers customer questions, supports search visibility and gives your brand a consistent voice.",
    image: "/images/studio/service-content.webp",
    imageAlt: "Editorial content creation workspace with photography and publishing tools",
    secondaryImage: "/images/studio/process-create.webp",
    secondaryImageAlt: "Barista creating video content for a hospitality brand",
    accent: "coral",
    heroNote: "Useful first. Unmistakably yours.",
    metrics: [{ value: "01", label: "Coherent editorial voice" }, { value: "Multi", label: "Format storytelling" }, { value: "Always", label: "Audience led" }],
    introTitle: "Attention is earned in the details, not demanded by the volume.",
    introCopy: "Publishing more is not a strategy. We find the intersection between what your audience cares about and what your brand can credibly add, then turn it into a repeatable editorial system.",
    introPoints: ["Clear content pillars with a genuine audience purpose", "A recognisable voice across formats and channels", "Production rhythms your team can actually sustain"],
    capabilitiesTitle: "From the big idea to the last cutdown.",
    capabilitiesCopy: "Strategy and creation stay connected, so every asset belongs to a larger story and every channel gets something made for its context.",
    capabilities: [
      { title: "Editorial strategy", copy: "Audience needs, content pillars, channel roles and publishing priorities shaped into a useful editorial roadmap." },
      { title: "Campaign platforms", copy: "A central creative idea with the flexibility to become films, social stories, articles and activations." },
      { title: "Social content", copy: "Channel-native concepts, copy and design that create a recognisable rhythm without chasing every trend." },
      { title: "Long-form storytelling", copy: "Articles, guides, thought leadership and landing-page narratives that make complex subjects clear and useful." },
      { title: "Scripts & narratives", copy: "Video concepts, interview structures and scripts with strong openings, natural pacing and a clear takeaway." },
      { title: "Content operations", copy: "Calendars, briefing templates, governance and repurposing workflows that keep quality high and production moving." },
    ],
    featureEyebrow: "One idea, intelligently adapted",
    featureTitle: "Build a content ecosystem, not a content pile.",
    featureCopy: "We plan the source story and its useful expressions together. A strong interview might become an expert article, a short film, a sales enablement asset and a week of focused social content—without feeling copied and pasted.",
    featureItems: [{ title: "Anchor", copy: "A substantial story or idea with genuine value at its centre." }, { title: "Adapt", copy: "Format, pace and opening shaped for each channel and audience moment." }, { title: "Extend", copy: "Connected calls to action and follow-up stories that deepen the relationship." }],
    processTitle: "An editorial engine your brand can keep running.",
    process: [{ title: "Listen", copy: "We review your audience, existing content, search demand and internal expertise." }, { title: "Map", copy: "We define pillars, formats, channel roles and a realistic production plan." }, { title: "Make", copy: "Writers, designers and producers create connected stories with clear review points." }, { title: "Learn", copy: "We assess resonance and outcomes, then refine topics, formats and distribution." }],
    showcase: { label: "Illustrative content direction", title: "Daybreak Journal", copy: "An editorial extension of the Daybreak Coffee concept, built around better everyday rituals. Brewing guides, people stories and short-form café films make the brand useful beyond the menu.", image: "/images/studio/hero-coffee.webp", imageAlt: "Coffee lifestyle portrait for an editorial content concept", tags: ["Editorial platform", "Social storytelling", "Video"], outcome: "A brand with something worthwhile to say between purchases." },
    faqs: [
      { question: "Do you create the content as well as the strategy?", answer: "Yes. Evo can support strategy only, create individual campaigns, or run an ongoing editorial programme. Writers, designers and production specialists are assembled around the formats and volume you need." },
      { question: "Can you work with our in-house marketing team?", answer: "Absolutely. We can provide the strategic framework, extra creative capacity or specialist production while your team retains day-to-day ownership. Roles, approvals and workflows are agreed up front." },
      { question: "How do you measure content performance?", answer: "Measures depend on the job of each asset. We may consider qualified attention, search visibility, saves, completion, assisted conversion or sales usefulness, and avoid treating a single engagement metric as universal success." },
      { question: "What is included in content marketing services?", answer: "Content marketing can include audience research, editorial strategy, topic planning, writing, creative production and distribution guidance. We shape the mix around what your customers need and what your team can sustain." },
      { question: "How often should a business publish content for SEO?", answer: "There is no ideal publishing frequency for every business. A steady, useful schedule built around genuine audience questions is more valuable than publishing often without a clear purpose." },
      { question: "Can content marketing help generate qualified leads?", answer: "Useful articles, guides and campaign content can answer buyer questions and support the next step in a customer journey. We align topics and calls to action with your goals, then measure qualified engagement and enquiries." },
    ],
    ctaTitle: "Let’s give your brand a story worth following.",
    related: ["photography-video-production", "seo-digital-marketing", "brand-strategy-identity"],
  },
  "influencer-marketing": {
    slug: "influencer-marketing",
    shortName: "Influencer Marketing",
    menuLabel: "Creator strategy and campaign activation",
    eyebrow: "Influencer Marketing",
    title: "Creator partnerships people can believe in.",
    description: "We connect brands with relevant voices and build creator-led campaigns where audience fit, creative freedom and commercial accountability work together.",
    metaTitle: "Influencer Marketing Agency and Campaigns | Evo Smart Technologies",
    metaDescription: "Plan influencer campaigns with creator research, clear briefs, partnership coordination and reporting aligned with your campaign goals.",
    image: "/images/studio/hero-skin.webp",
    imageAlt: "Creator recording a natural skincare product video",
    secondaryImage: "/images/studio/process-create.webp",
    secondaryImageAlt: "Behind-the-scenes creator filming in a café setting",
    accent: "coral",
    heroNote: "Right voices. Real stories. Clear outcomes.",
    metrics: [{ value: "Fit", label: "Before follower count" }, { value: "Co-", label: "Created with talent" }, { value: "Full", label: "Campaign visibility" }],
    introTitle: "The most effective influence starts with trust, not reach.",
    introCopy: "Audiences know the difference between a forced endorsement and a story that belongs in a creator’s world. We build partnerships around genuine relevance, then give creators the strategic context and space to make work their community will value.",
    introPoints: ["Creator selection based on audience and credibility", "Clear briefs that protect both brand intent and creator voice", "Contracts, usage, timelines and reporting managed end to end"],
    capabilitiesTitle: "Everything a responsible creator campaign needs.",
    capabilitiesCopy: "From one focused product moment to an always-on ambassador programme, we manage the details behind work that feels effortless.",
    capabilities: [
      { title: "Creator strategy", copy: "Campaign role, audience segments, platform mix and partnership models grounded in your business objective." },
      { title: "Discovery & vetting", copy: "Relevant creator shortlists informed by content quality, audience context, brand safety and past partnerships." },
      { title: "Creative development", copy: "Campaign hooks and collaborative briefs with clear messages, mandatory details and room for interpretation." },
      { title: "Outreach & negotiation", copy: "Availability, fees, deliverables, usage rights, exclusivity and terms managed transparently." },
      { title: "Campaign management", copy: "Timelines, product coordination, reviews, publishing and issue handling through one organised workflow." },
      { title: "Measurement & learning", copy: "Reach, attention, engagement, traffic and conversion signals interpreted in the context of campaign goals." },
    ],
    featureEyebrow: "The partnership brief",
    featureTitle: "Structure the essentials. Leave room for magic.",
    featureCopy: "A good creator brief is specific about the audience, objective and non-negotiables—but not a word-for-word script. We create alignment before production so the final content feels natural and still does its job.",
    featureItems: [{ title: "Brand truth", copy: "The product benefit, proof and message the partnership needs to communicate." }, { title: "Creator truth", copy: "The format, tone and audience relationship that make this creator worth hearing." }, { title: "Shared success", copy: "Agreed deliverables, usage, disclosure and measures before anyone presses record." }],
    processTitle: "Thoughtful matchmaking. Meticulous activation.",
    process: [{ title: "Align", copy: "We define the campaign role, audience, markets, platforms and measurement plan." }, { title: "Match", copy: "We research, vet and shortlist creators with a clear rationale for every recommendation." }, { title: "Co-create", copy: "We agree terms, shape concepts and coordinate production with structured feedback." }, { title: "Activate & learn", copy: "We manage publishing, monitor response and turn results into better future partnerships." }],
    showcase: { label: "Illustrative creator concept", title: "Skin, in real life", copy: "A skincare creator direction built around unpolished morning routines and honest product demonstration. A small, relevant creator mix tells one consistent story in distinctly personal ways.", image: "/images/studio/hero-skin.webp", imageAlt: "Skincare creator sharing a product in a natural home setting", tags: ["Creator casting", "Campaign concept", "UGC"], outcome: "Product proof that feels like a recommendation, not an interruption." },
    faqs: [
      { question: "How do you choose the right creators?", answer: "We look beyond follower counts to audience relevance, content quality, tone, credibility, engagement patterns and brand suitability. Recommendations include a rationale and are reviewed with you before outreach." },
      { question: "Can we reuse creator content in our own marketing?", answer: "Yes, when the appropriate usage rights are agreed. We clarify channels, duration, paid amplification, editing and territory during negotiation so everyone understands how the content can be used." },
      { question: "Do you handle disclosure and campaign administration?", answer: "We include applicable paid-partnership disclosure requirements in briefs and reviews, and coordinate deliverables, approvals and publishing. Contractual and legal terms are agreed with the relevant parties before activation." },
      { question: "How much does an influencer marketing campaign cost?", answer: "Campaign cost depends on creator selection, deliverables, production, usage rights and paid amplification. We build a transparent scope around your objectives and confirm fees before any partnership is booked." },
      { question: "How do you measure influencer marketing results?", answer: "We agree measures before launch, which may include relevant reach, views, engagement, saves, site visits, enquiries or sales. Reporting puts those signals in context instead of relying on follower count alone." },
      { question: "Can influencer marketing work for a small business?", answer: "Yes. The right campaign may use local or specialist creators with a closely matched audience rather than a large following. We shape the creator mix and deliverables around your market, budget and goals." },
    ],
    ctaTitle: "Let’s build a creator campaign with real chemistry.",
    related: ["talent-management", "photography-video-production", "content-marketing"],
  },
  "talent-management": {
    slug: "talent-management",
    shortName: "Talent Management",
    menuLabel: "Representation and career development",
    eyebrow: "Talent Management",
    title: "Creative careers, managed with purpose.",
    description: "We help creators and creative talent shape their positioning, choose the right opportunities and build sustainable careers without losing what makes them distinctive.",
    metaTitle: "Talent Management for Creators and Public Figures | Evo Smart Technologies",
    metaDescription: "Professional talent management support for creators, including career planning, brand partnerships, communications and opportunity coordination.",
    image: "/images/studio/portrait-0.webp",
    imageAlt: "Creative talent portrait against a warm yellow background",
    secondaryImage: "/images/studio/portrait-2.webp",
    secondaryImageAlt: "Creative professional portrait representing individual talent positioning",
    accent: "lime",
    heroNote: "Your voice. Your value. Your next chapter.",
    metrics: [{ value: "01:01", label: "Personal career strategy" }, { value: "Fit", label: "Selective partnerships" }, { value: "Long", label: "Term perspective" }],
    introTitle: "Representation should create room for your best work.",
    introCopy: "A meaningful career is more than a stream of opportunities. We help talent make deliberate choices, communicate their value and manage the practical details—so growth strengthens rather than dilutes their creative identity.",
    introPoints: ["A positioning built around your strengths and ambitions", "Selective commercial opportunities with clear terms", "Practical support across planning, negotiation and delivery"],
    capabilitiesTitle: "Support for the career behind the content.",
    capabilitiesCopy: "Our role flexes around where you are and where you want to go, with honest advice and a clear view of both creative and commercial priorities.",
    capabilities: [
      { title: "Career strategy", copy: "Ambition mapping, opportunity assessment and a practical plan for building a more focused, resilient career." },
      { title: "Personal positioning", copy: "A clear creative proposition, profile narrative and media kit that communicate your value professionally." },
      { title: "Brand partnerships", copy: "Opportunity sourcing, fit assessment and introductions that support both income and long-term credibility." },
      { title: "Commercial coordination", copy: "Fee discussions, deliverables, timelines and terms organised carefully with brands and production teams." },
      { title: "Content direction", copy: "Channel planning and creative development that strengthen your voice without turning your life into a content calendar." },
      { title: "Growth & development", copy: "Regular reviews, new format exploration and guidance as your audience, offers and ambitions evolve." },
    ],
    featureEyebrow: "A talent-first filter",
    featureTitle: "Not every opportunity is the right opportunity.",
    featureCopy: "We assess partnerships through three lenses: whether they fit your creative direction, whether they respect your value and whether they support the career you want next. A clear no can be as useful as the right yes.",
    featureItems: [{ title: "Alignment", copy: "Does the opportunity make sense to your audience and your body of work?" }, { title: "Value", copy: "Are scope, effort, usage, exclusivity and reward balanced fairly?" }, { title: "Direction", copy: "Will this create useful relationships, learning or future possibilities?" }],
    processTitle: "A working relationship built on clarity and trust.",
    process: [{ title: "Understand", copy: "We discuss your ambitions, current platform, boundaries, strengths and working preferences." }, { title: "Position", copy: "We shape your proposition, materials, partnership criteria and practical growth plan." }, { title: "Connect", copy: "We identify relevant opportunities and coordinate the commercial and creative details." }, { title: "Develop", copy: "We review each chapter honestly and adjust the plan as your career evolves." }],
    showcase: { label: "Illustrative talent roadmap", title: "From creator to creative studio", copy: "A development pathway for a lifestyle creator ready to expand into long-form storytelling and selective brand consulting—without losing the accessible voice their community values.", image: "/images/studio/portrait-3.webp", imageAlt: "Creative professional portrait for a talent development concept", tags: ["Career strategy", "Positioning", "Partnerships"], outcome: "Growth that adds depth, not just more deliverables." },
    faqs: [
      { question: "Who is Evo talent management for?", answer: "Our approach is suited to creators and creative professionals who want thoughtful, long-term career support. Fit, goals and working expectations matter more than a particular follower threshold." },
      { question: "Will you guarantee brand partnerships?", answer: "No responsible manager can guarantee opportunities. We can improve positioning, identify relevant prospects and coordinate outreach professionally, but partnership decisions always depend on brand needs, timing and mutual fit." },
      { question: "How does the commercial relationship work?", answer: "Scope, representation terms, fees and any commission structure are discussed transparently before work begins. The right arrangement depends on whether you need ongoing representation or a defined career-development project." },
      { question: "What does a talent manager do for creators?", answer: "A talent manager can help shape your positioning, assess opportunities, coordinate brand partnerships and keep commercial details organised, while helping your creative work stay aligned with your longer-term goals." },
      { question: "How can a creator apply for talent management?", answer: "Start by sharing your work, audience, current goals and the support you are looking for. We review fit and expectations together before agreeing any representation or project scope." },
      { question: "How are talent management fees agreed?", answer: "Fees and any commission are discussed in advance and written into clear terms. The arrangement depends on the work involved, the representation scope and the opportunities being coordinated." },
    ],
    ctaTitle: "Ready to shape the next chapter of your creative career?",
    related: ["influencer-marketing", "brand-strategy-identity", "content-marketing"],
  },
  "photography-video-production": {
    slug: "photography-video-production",
    shortName: "Photography & Video Production",
    menuLabel: "Still, motion and campaign production",
    eyebrow: "Photography & Video Production",
    title: "Images that stop the scroll. Stories that stay.",
    description: "From creative concept to final grade, we produce photography and film with a clear idea, an organised set and every deliverable planned for its destination.",
    metaTitle: "Photography and Video Content Production | Evo Smart Technologies",
    metaDescription: "Produce brand photography, campaign video and social content with planning, shoot coordination and post-production support from Evo.",
    image: "/images/studio/process-create.webp",
    imageAlt: "Professional café video production with lighting and mobile camera rig",
    secondaryImage: "/images/studio/hero-food.webp",
    secondaryImageAlt: "Food photography composition created for a hospitality campaign",
    accent: "violet",
    heroNote: "One creative vision. Every useful frame.",
    metrics: [{ value: "360°", label: "Pre-to-post production" }, { value: "Still", label: "And motion together" }, { value: "Multi", label: "Format delivery" }],
    introTitle: "Great production starts long before the camera rolls.",
    introCopy: "The idea, audience and usage plan shape every practical decision—from casting and lighting to aspect ratios and edit versions. We bring creative ambition and production discipline together so shoot day runs smoothly and the assets keep working afterwards.",
    introPoints: ["A clear treatment and shot plan before production", "Still and motion captured as one coherent visual world", "Organised post-production and channel-ready delivery"],
    capabilitiesTitle: "A complete production team, shaped around the brief.",
    capabilitiesCopy: "From a focused product session to a multi-day brand campaign, we assemble the right specialists and keep every detail accountable to the creative idea.",
    capabilities: [
      { title: "Creative direction", copy: "Concepts, treatments, moodboards and visual references that align the team before pre-production begins." },
      { title: "Photography", copy: "Campaign, lifestyle, product, food, portrait and corporate imagery with deliberate lighting and composition." },
      { title: "Video production", copy: "Brand films, social stories, interviews, product demonstrations and campaign motion made for real viewing contexts." },
      { title: "Pre-production", copy: "Casting, locations, schedules, shot lists, art direction, props and logistics coordinated into a clear plan." },
      { title: "Post-production", copy: "Editing, sound, colour, retouching, motion graphics and versioning with structured review rounds." },
      { title: "Asset delivery", copy: "Organised masters and exports prepared for web, social, presentations, advertising and internal use." },
    ],
    featureEyebrow: "The shoot map",
    featureTitle: "Plan the coverage. Protect the spontaneity.",
    featureCopy: "A detailed shot map gives production its rhythm and makes space for the unscripted moments that often become the strongest assets. We plan hero frames first, then build variations around channel and campaign needs.",
    featureItems: [{ title: "Hero", copy: "The definitive images and scenes that carry the campaign’s central idea." }, { title: "Story", copy: "Supporting moments, details and human interactions that create depth and pace." }, { title: "Utility", copy: "Cutdowns, vertical frames, product details and clean backgrounds for everyday use." }],
    processTitle: "Calm sets. Clear decisions. Considered delivery.",
    process: [{ title: "Concept", copy: "We agree the brief, audience, usage, creative treatment and production parameters." }, { title: "Prepare", copy: "We confirm cast, crew, location, schedule, art direction and every shot priority." }, { title: "Produce", copy: "We direct still and motion capture with an organised on-set review process." }, { title: "Finish", copy: "We edit, grade, retouch, mix and deliver approved assets in every agreed format." }],
    showcase: { label: "Illustrative production direction", title: "The everyday, beautifully observed", copy: "A hospitality shoot concept balancing crafted product frames with genuine café rituals. Warm natural light and a shared shot plan create a connected library of photography and vertical film.", image: "/images/studio/process-create.webp", imageAlt: "Hospitality brand film production in a sunlit café", tags: ["Art direction", "Photography", "Social film"], outcome: "One shoot day. A richer, more useful content library." },
    faqs: [
      { question: "Can you manage both photography and video in one shoot?", answer: "Yes. Planning still and motion together can create a more coherent asset library and efficient production. We structure the crew, schedule and lighting around both needs rather than treating one as an afterthought." },
      { question: "What should we prepare before requesting a production estimate?", answer: "Share your objective, intended channels, approximate number of deliverables, location preferences, timing and any references. If the idea is still open, we can develop the treatment and production approach with you." },
      { question: "How are revisions and usage handled?", answer: "The estimate states review rounds, final formats, delivery timing and agreed usage considerations. Additional versions or significant changes after approval are scoped clearly before work continues." },
      { question: "How much do photography and video production services cost?", answer: "Production costs depend on the creative scope, shoot days, crew, locations, equipment, post-production and usage needs. We provide a clear estimate once the brief and required deliverables are understood." },
      { question: "What is included in a video production process?", answer: "A production can include creative development, treatment, planning, casting or locations, filming, editing, colour, sound and final exports. We confirm the exact stages and review points in your scope." },
      { question: "Can you create short-form videos for social media?", answer: "Yes. We can plan and produce vertical video, cutdowns and platform-ready versions, with the opening, pacing and format shaped for where each asset will appear." },
    ],
    ctaTitle: "Have a story worth putting in the frame?",
    related: ["content-marketing", "influencer-marketing", "brand-strategy-identity"],
  },
};

export const serviceList = Object.values(servicePages);
export const serviceSlugs = Object.keys(servicePages) as ServiceSlug[];
