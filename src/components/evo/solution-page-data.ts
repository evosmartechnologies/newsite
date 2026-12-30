export type SolutionPageData = {
  slug: string;
  label: string;
  menuDescription: string;
  pageTitle: string;
  seoDescription: string;
  heroEyebrow: string;
  heroTitle: string;
  heroCopy: string;
  video: string;
  poster: string;
  visualLabel: string;
  whatWeDoTitle: string;
  whatWeDoCopy: string;
  coverage: { title: string; copy: string }[];
  process: { title: string; copy: string }[];
  outcomes: { title: string; copy: string }[];
  faqs: { question: string; answer: string }[];
  relatedService: { title: string; href: string };
};

export const solutionPages: SolutionPageData[] = [
  {
    slug: "brand-market-direction",
    label: "Brand & Market Direction",
    menuDescription: "Position your business with a clear audience, story and roadmap.",
    pageTitle: "Brand Strategy & Market Direction",
    seoDescription:
      "Build a clearer brand position with audience insight, competitor analysis, message architecture and a practical marketing roadmap from Evo Smart Technologies.",
    heroEyebrow: "Brand strategy / Market direction",
    heroTitle: "Build a brand direction your customers recognize—and your team can use.",
    heroCopy:
      "Turn market understanding into a focused brand position, a consistent message and a marketing roadmap that helps your team make confident decisions.",
    video: "/videos/solutions/brand-culture.mp4",
    poster: "/images/case-studies/coffee.webp",
    visualLabel: "BRAND / CULTURE / DIRECTION",
    whatWeDoTitle: "Make the reason to choose you clear.",
    whatWeDoCopy:
      "Evo connects business context, customer insight and category research to shape a brand direction that is distinctive, relevant and practical to apply across your marketing.",
    coverage: [
      {
        title: "Brand discovery and audit",
        copy: "Review your current brand, offer, communications and business priorities to understand what is clear and where the gaps are.",
      },
      {
        title: "Positioning and differentiation",
        copy: "Define a credible place in the market and the reasons customers should consider your business.",
      },
      {
        title: "Audience and customer insight",
        copy: "Organize available research and customer context into useful audience needs, motivations and decision factors.",
      },
      {
        title: "Competitor and category analysis",
        copy: "Understand category conventions and competitor messages to find relevant opportunities to stand apart.",
      },
      {
        title: "Message architecture",
        copy: "Create a usable hierarchy of core messages, supporting proof points and audience-specific language.",
      },
      {
        title: "Marketing strategy and roadmap",
        copy: "Turn the agreed direction into priorities, channels and next steps your team can plan around.",
      },
      {
        title: "Funnel and customer-journey analysis",
        copy: "Map key stages from first discovery through consideration and action to identify friction and missing information.",
      },
    ],
    process: [
      {
        title: "Discover",
        copy: "Align on your goals, offer, existing brand materials, customer context and the questions the work needs to answer.",
      },
      {
        title: "Strategize",
        copy: "Bring research and category signals together to define positioning, audiences, messages and the opportunity.",
      },
      {
        title: "Execute",
        copy: "Document the brand direction and translate it into a practical marketing roadmap with clear priorities.",
      },
      {
        title: "Optimize",
        copy: "Review how the direction is being used, learn from audience response and identify where the roadmap should evolve.",
      },
    ],
    outcomes: [
      {
        title: "A focused market position",
        copy: "A clear point of difference grounded in your offer, audience and category context.",
      },
      {
        title: "More consistent messaging",
        copy: "A shared message structure that helps teams communicate the same value with greater clarity.",
      },
      {
        title: "Better-informed priorities",
        copy: "A practical view of where marketing effort can support the business goals you have agreed.",
      },
      {
        title: "A customer-led journey",
        copy: "A clearer picture of what customers need to understand at each stage of their decision.",
      },
    ],
    faqs: [
      {
        question: "What is included in brand and market direction?",
        answer:
          "The scope can include brand discovery, audience insight, competitor and category analysis, positioning, message architecture, customer-journey analysis and a marketing roadmap. We agree the right mix after understanding your goals.",
      },
      {
        question: "Is this service suitable for an established brand?",
        answer:
          "Yes. A brand audit and market review can help an established business clarify its position, adapt its messages or align marketing priorities as the business changes.",
      },
      {
        question: "Will Evo also create the visual identity?",
        answer:
          "This solution focuses on strategic direction and messaging. Visual identity design can be scoped separately when it is the right next step for your brand.",
      },
    ],
    relatedService: {
      title: "Explore brand and marketing strategy",
      href: "/services/brand-marketing-strategy/",
    },
  },
  {
    slug: "demand-campaign-performance",
    label: "Demand & Campaign Performance",
    menuDescription: "Connect paid campaigns to landing experiences and measurement.",
    pageTitle: "Demand Generation & Campaign Performance",
    seoDescription:
      "Plan and improve paid search and social campaigns with creative testing, landing-page alignment and conversion measurement from Evo Smart Technologies.",
    heroEyebrow: "Demand generation / Campaign performance",
    heroTitle: "Turn campaign investment into clearer, measurable demand.",
    heroCopy:
      "Connect audience, offer, creative and landing experience in a paid campaign plan built to learn from performance and support better decisions.",
    video: "/videos/solutions/media-performance.mp4",
    poster: "/images/case-studies/retail.webp",
    visualLabel: "CAMPAIGNS / CREATIVE / PERFORMANCE",
    whatWeDoTitle: "Put strategy, creative and measurement on the same brief.",
    whatWeDoCopy:
      "Evo plans paid media around your commercial objective, then aligns campaign setup, creative testing, landing pages and reporting so the work can be assessed as one connected journey.",
    coverage: [
      {
        title: "Paid media strategy",
        copy: "Clarify the campaign objective, audience, channel roles, budget considerations and measures before launch.",
      },
      {
        title: "Search campaigns",
        copy: "Structure paid search around relevant intent, useful ad messages and a destination that supports the next action.",
      },
      {
        title: "Paid social campaigns",
        copy: "Plan social campaigns around audience context, creative formats, offers and the role of each placement.",
      },
      {
        title: "Campaign setup and governance",
        copy: "Set up naming, account structure, tracking requirements and review practices that keep delivery organized.",
      },
      {
        title: "Creative and offer testing",
        copy: "Develop practical test ideas for messages, formats and offers, then use results to guide the next iteration.",
      },
      {
        title: "Landing-page alignment",
        copy: "Check that campaign promise, page content and conversion action work together from click to response.",
      },
      {
        title: "Conversion measurement and reporting",
        copy: "Define available conversion signals and report what happened, what was learned and what to consider next.",
      },
    ],
    process: [
      {
        title: "Discover",
        copy: "Understand the offer, audience, current campaigns, landing experience, budget parameters and business objective.",
      },
      {
        title: "Strategize",
        copy: "Choose channel roles, campaign structure, creative angles and measurement requirements before implementation.",
      },
      {
        title: "Execute",
        copy: "Set up campaigns, coordinate approved creative and confirm that the customer journey and tracking are ready.",
      },
      {
        title: "Optimize",
        copy: "Review performance signals, run agreed tests and prioritize changes based on evidence rather than assumptions.",
      },
    ],
    outcomes: [
      {
        title: "A clearer campaign plan",
        copy: "Shared objectives, audience priorities and channel roles before media goes live.",
      },
      {
        title: "A more connected journey",
        copy: "Campaign messages and landing pages that support the same offer and next step.",
      },
      {
        title: "Useful testing insights",
        copy: "A record of what was tested and what the available results suggest for future campaigns.",
      },
      {
        title: "More informed decisions",
        copy: "Reporting that connects delivery and conversion signals to the decisions your team needs to make.",
      },
    ],
    faqs: [
      {
        question: "Which paid channels can be included?",
        answer:
          "The channel mix depends on your audience, objective and existing accounts. Paid search and paid social can be considered as part of a plan, with scope agreed before campaign setup.",
      },
      {
        question: "Can Evo work with our existing landing pages?",
        answer:
          "Yes. We can review the relationship between the campaign promise, page content and conversion action, then recommend practical alignment improvements.",
      },
      {
        question: "Can you guarantee a specific campaign result?",
        answer:
          "No responsible campaign partner can guarantee a particular outcome. We agree the objective and measurement approach, then use available performance evidence to guide testing and optimization.",
      },
    ],
    relatedService: {
      title: "Explore paid campaigns and performance marketing",
      href: "/services/paid-campaigns-performance-marketing/",
    },
  },
  {
    slug: "content-media-creators",
    label: "Content, Media & Creators",
    menuDescription: "Bring production, talent and distribution together around the brief.",
    pageTitle: "Content, Media Production & Creator Campaigns",
    seoDescription:
      "Plan content production, product photography, video, creator partnerships and publishing as one coordinated media solution with Evo Smart Technologies.",
    heroEyebrow: "Content / Media production / Creators",
    heroTitle: "Create content that earns attention—and gives every channel a role.",
    heroCopy:
      "Bring the brief, production, talent and publishing plan together to make useful brand content that is ready for the places your audience finds you.",
    video: "/videos/solutions/marketing-operations.mp4",
    poster: "/images/studio/hero-fitness.webp",
    visualLabel: "CONTENT / PRODUCTION / CREATORS",
    whatWeDoTitle: "Make one clear idea work across the whole content journey.",
    whatWeDoCopy:
      "Evo coordinates content planning, visual production, creator collaboration and distribution so each asset has a purpose—from the first concept through post-production and publishing.",
    coverage: [
      {
        title: "Creative and production concepting",
        copy: "Turn the brief into a clear creative direction, production approach and asset plan.",
      },
      {
        title: "Photography and video production",
        copy: "Plan product, lifestyle and brand photography alongside advertisements, reels, vertical video and cutdowns.",
      },
      {
        title: "Art direction and post-production",
        copy: "Coordinate set styling, visual direction, editing and finishing to prepare content for its intended use.",
      },
      {
        title: "Talent and creator collaboration",
        copy: "Support casting, model and on-camera talent sourcing, creator partnerships and campaign coordination.",
      },
      {
        title: "UGC and testimonial direction",
        copy: "Shape creator-led and customer-story content with clear briefs, guidance and review expectations.",
      },
      {
        title: "Publishing and distribution",
        copy: "Plan owned-channel publishing, paid distribution, PR story development and creator or partner amplification.",
      },
      {
        title: "Production asset libraries",
        copy: "Organize approved outputs and versions so teams can find and reuse the right assets for planned channels.",
      },
    ],
    process: [
      {
        title: "Discover",
        copy: "Define the audience, objective, message, channel needs, production constraints and people involved.",
      },
      {
        title: "Strategize",
        copy: "Shape the creative concept, asset list, talent approach, publishing plan and review process around the brief.",
      },
      {
        title: "Execute",
        copy: "Coordinate production and creator deliverables, manage reviews and prepare approved content for distribution.",
      },
      {
        title: "Optimize",
        copy: "Review channel response and asset usage, then apply relevant learnings to the next content cycle.",
      },
    ],
    outcomes: [
      {
        title: "A production-ready plan",
        copy: "Clear creative direction, required assets, responsibilities and review points before production begins.",
      },
      {
        title: "Content built for its context",
        copy: "Photography and video planned around the format, message and audience of each intended channel.",
      },
      {
        title: "Coordinated creator work",
        copy: "Talent and creator collaboration guided by an agreed brief, deliverables and approval process.",
      },
      {
        title: "A more usable asset library",
        copy: "Organized approved files that make it easier for your team to publish and reuse content consistently.",
      },
    ],
    faqs: [
      {
        question: "Can content production and creator partnerships be combined?",
        answer:
          "Yes. The production plan can include brand photography or video alongside creator or UGC deliverables when they support the same audience and campaign objective.",
      },
      {
        question: "Do you plan content for specific channels?",
        answer:
          "Yes. We can plan formats, cutdowns and publishing needs for the channels included in the agreed brief, rather than treating every asset as one-size-fits-all.",
      },
      {
        question: "How are talent and creator usage rights handled?",
        answer:
          "Usage, duration, territory and any paid-media permissions should be agreed with the relevant talent or creator before work begins. Those terms are confirmed as part of the project scope.",
      },
    ],
    relatedService: {
      title: "Explore media production, product shoots and ads",
      href: "/services/media-production-product-shoots-advertisements/",
    },
  },
  {
    slug: "ai-enabled-customer-journeys",
    label: "AI-Enabled Customer Journeys",
    menuDescription: "Plan practical customer workflows with clear human oversight.",
    pageTitle: "AI Automation & Customer Journey Solutions",
    seoDescription:
      "Improve customer and lead workflows with AI automation planning, CRM recommendations, lead routing and human-reviewed follow-up from Evo Smart Technologies.",
    heroEyebrow: "AI / Customer experience / Automation",
    heroTitle: "Design customer journeys that move faster, with people in control.",
    heroCopy:
      "Find the repeatable work slowing down customer response, then shape practical AI and automation workflows with clear ownership, quality checks and human handoffs.",
    video: "/videos/solutions/ai-automation.mp4",
    poster: "/images/services/innovation.webp",
    visualLabel: "AI / CUSTOMER JOURNEYS / HUMAN CONTROL",
    whatWeDoTitle: "Make customer workflows easier to run and improve.",
    whatWeDoCopy:
      "Evo maps customer journeys and lead flows, then helps define where automation can support the team, what information it can use and when a person should take over.",
    coverage: [
      {
        title: "Customer-journey and enquiry review",
        copy: "Map customer touchpoints and review how enquiries arrive, move between teams and receive a response.",
      },
      {
        title: "Approved knowledge and tone guidelines",
        copy: "Set the trusted information, language and boundaries that should guide automated customer interactions.",
      },
      {
        title: "FAQ and prompt design",
        copy: "Organize common questions and draft instructions that keep AI-assisted responses relevant to the approved context.",
      },
      {
        title: "Lead routing and follow-up sequences",
        copy: "Define how enquiries are categorized, assigned and followed up, including the conditions for human review.",
      },
      {
        title: "CRM and messaging workflow concepts",
        copy: "Recommend CRM considerations and outline email or WhatsApp workflow concepts that fit existing operations.",
      },
      {
        title: "Dashboard and quality requirements",
        copy: "Identify the information teams need to monitor workflow status, response quality and unresolved exceptions.",
      },
      {
        title: "Operating documentation",
        copy: "Document ownership, escalation rules, review routines and the practical steps needed to operate the workflow.",
      },
    ],
    process: [
      {
        title: "Discover",
        copy: "Map the current journey, enquiry sources, team responsibilities, tools and recurring customer questions.",
      },
      {
        title: "Strategize",
        copy: "Select suitable workflow opportunities and define approved information, human checkpoints and success measures.",
      },
      {
        title: "Execute",
        copy: "Shape the workflow, routing rules, prompts, follow-up concepts and documentation for the agreed scope.",
      },
      {
        title: "Optimize",
        copy: "Review quality, exceptions and team feedback, then refine the workflow with clear operational ownership.",
      },
    ],
    outcomes: [
      {
        title: "Clearer ownership",
        copy: "Defined responsibilities for automated steps, customer follow-up and cases that require a person.",
      },
      {
        title: "More consistent handling",
        copy: "A documented approach to common enquiries, approved information and response expectations.",
      },
      {
        title: "Fewer avoidable handoff gaps",
        copy: "Visible routing and escalation rules that help teams understand what should happen next.",
      },
      {
        title: "A workflow the team can review",
        copy: "Quality checks and dashboard requirements that support ongoing monitoring and improvement.",
      },
    ],
    faqs: [
      {
        question: "Does AI replace the people handling customer enquiries?",
        answer:
          "No. The workflow is designed around the agreed role of automation and the points where a person should review, decide or take over. Human ownership and escalation rules are defined during planning.",
      },
      {
        question: "Can this work with our existing CRM?",
        answer:
          "We can review your current CRM and recommend workflow considerations. Any integration or platform implementation is scoped separately after the system requirements are understood.",
      },
      {
        question: "What information should an AI-assisted workflow use?",
        answer:
          "The workflow should rely on information your business has approved, with clear tone and response guidelines. The scope also defines what it should not answer and how uncertain cases are escalated.",
      },
    ],
    relatedService: {
      title: "Explore AI automation and customer relationships",
      href: "/services/ai-automation-customer-relationships/",
    },
  },
];
