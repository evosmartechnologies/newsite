export type TechnologyServiceData = {
  slug: string;
  name: string;
  summary: string;
  headline: string;
  description: string;
  metaTitle: string;
  metaDescription: string;
  image: string;
  imageAlt: string;
  promise: string;
  whyItMatters: string;
  workCovers: { title: string; copy: string }[];
  process: { title: string; copy: string }[];
  deliverables: string[];
  outcomes: { title: string; copy: string }[];
  measurement: string;
  considerations: { title: string; copy: string; points: string[] };
  faqs: { question: string; answer: string }[];
  related: string[];
  serviceLinks: { title: string; href: string }[];
  legacyAnchor?: string;
};

export const technologyServices: TechnologyServiceData[] = [
  {
    slug: "websites-commerce",
    name: "Website & Commerce Experiences",
    summary: "Design and build useful digital experiences around customer needs and business goals.",
    headline: "Make the next click feel like the right one.",
    description:
      "Plan, design and develop responsive websites and commerce experiences with clear content, useful journeys and dependable technology.",
    metaTitle: "Website & Commerce Development Services | Evo Smart Technologies",
    metaDescription:
      "Plan, design and build responsive websites and ecommerce experiences with Evo Smart Technologies, from user journeys and content structure to development and launch.",
    image: "/images/services/commerce.webp",
    imageAlt: "Layered translucent forms representing a flexible digital design system",
    promise: "Bring content, design and engineering together around the decisions your customers need to make.",
    whyItMatters:
      "A website is often where a first impression becomes a decision. Clear information, accessible interaction and a reliable path to enquiry or purchase help customers understand what to do next.",
    workCovers: [
      { title: "Experience discovery", copy: "Clarify the audience, business goals, existing content, technical context and the outcomes the site should support." },
      { title: "UX and information architecture", copy: "Plan the sitemap, navigation and key journeys so visitors can find relevant information and move forward." },
      { title: "UI and design systems", copy: "Create responsive interfaces, reusable components and interaction states aligned with the brand." },
      { title: "Web development and CMS", copy: "Build structured, responsive pages with content workflows and integrations agreed for the project." },
      { title: "E-commerce experiences", copy: "Shape catalogue discovery, product information, cart and checkout around the needs of customers and operators." },
      { title: "Quality and launch readiness", copy: "Review responsive behaviour, accessibility considerations, technical SEO foundations and agreed performance checks." },
    ],
    process: [
      { title: "Discover", copy: "Align on audiences, goals, content, functionality, stakeholders and the current technology environment." },
      { title: "Strategize", copy: "Agree site structure, key journeys, platform direction, measurement needs and delivery priorities." },
      { title: "Execute", copy: "Design and build in reviewable stages, testing important content and interactions as they take shape." },
      { title: "Optimize", copy: "Check the live experience against agreed quality criteria and use available behaviour data to plan improvements." },
    ],
    deliverables: [
      "Website requirements and audience journey notes",
      "Sitemap, page structure and content recommendations",
      "Responsive interface designs and reusable components",
      "Website or commerce implementation for the agreed scope",
      "Quality checks, launch support and team handover",
    ],
    outcomes: [
      { title: "A clearer customer journey", copy: "Visitors can understand the offer, find useful information and identify a next step." },
      { title: "A flexible digital foundation", copy: "Reusable page patterns and agreed content workflows make routine updates easier to manage." },
      { title: "A considered commerce experience", copy: "Product discovery and purchase steps are planned around real customer and operational needs." },
      { title: "A more confident launch", copy: "The team has agreed requirements, checks and handover guidance for the delivered scope." },
    ],
    measurement:
      "We agree suitable measures for the project, such as task completion, form or checkout progression, page performance, accessibility findings and content engagement. Results depend on the starting point, implementation, traffic and measurement access.",
    considerations: {
      title: "Platforms, content and integrations",
      copy: "The right website or commerce platform depends on your catalogue, internal workflows, content owners and technical constraints.",
      points: [
        "Confirm platform, hosting, payment and third-party account ownership before implementation.",
        "Agree who supplies and approves copy, product information, images and legal content.",
        "Scope integrations against available APIs, permissions and vendor requirements.",
        "Set launch, maintenance and support responsibilities with the delivery plan.",
      ],
    },
    faqs: [
      { question: "Can you redesign an existing website?", answer: "Yes. We can review the current experience, content, URLs, analytics and technical constraints, then plan the redesign and any necessary migration or redirect work." },
      { question: "Can our team update the site after launch?", answer: "We can build around an agreed CMS and reusable content patterns, then provide a handover so your team understands how to manage routine updates." },
      { question: "Do you guarantee search rankings or sales?", answer: "No. We build useful, technically considered experiences, but rankings and sales depend on many factors outside the website build. We agree measurable indicators and report what the available data supports." },
    ],
    related: ["website-performance-accessibility", "custom-ai-software-development"],
    serviceLinks: [
      { title: "Explore brand and marketing strategy", href: "/services/brand-marketing-strategy/" },
      { title: "Explore AI customer workflow services", href: "/services/ai-automation-customer-relationships/" },
    ],
    legacyAnchor: "websites",
  },
  {
    slug: "custom-ai-software-development",
    name: "Custom AI Software Development",
    summary: "Scope practical AI-enabled software around a defined user need and business workflow.",
    headline: "Build useful AI into software your team can understand and own.",
    description:
      "Explore, design and develop custom AI-enabled software around a clear problem, approved data, the systems you use and the people responsible for operating it.",
    metaTitle: "Custom AI Software Development | Evo Smart Technologies",
    metaDescription:
      "Develop custom AI-enabled software around your business workflows, data, integrations and user needs with Evo Smart Technologies.",
    image: "/images/services/innovation.webp",
    imageAlt: "Abstract visual representing applied AI and connected business workflows",
    promise: "Move from an interesting AI idea to a defined software use case with clear users, boundaries and next steps.",
    whyItMatters:
      "Custom AI software should solve a specific problem, not add complexity for its own sake. Early discovery helps determine whether AI is appropriate, what information it needs and how people will review its output.",
    workCovers: [
      { title: "Use-case discovery", copy: "Define the user, workflow, business problem and expected role of AI before choosing a build approach." },
      { title: "Product and workflow design", copy: "Map user journeys, roles, inputs, outputs, review points and exceptions for the proposed software." },
      { title: "AI feature and model planning", copy: "Assess suitable model capabilities, approved knowledge sources and evaluation requirements for the use case." },
      { title: "Application architecture", copy: "Plan the application components, data movement, access controls and integration boundaries needed for the agreed scope." },
      { title: "Interface and software development", copy: "Build the agreed user experience and application functionality with reviewable milestones and documented decisions." },
      { title: "Testing and operating handover", copy: "Test representative scenarios, record limitations and prepare ownership and maintenance guidance." },
    ],
    process: [
      { title: "Discover", copy: "Review the problem, users, data readiness, current process, security expectations and available systems." },
      { title: "Strategize", copy: "Choose an appropriate product scope, technical approach, model evaluation plan and human oversight." },
      { title: "Execute", copy: "Develop and test the agreed application in stages, reviewing user experience and AI behaviour together." },
      { title: "Optimize", copy: "Use test results and operational feedback to prioritize changes, maintenance and further development." },
    ],
    deliverables: [
      "Use-case and product requirements brief",
      "Workflow, role and application architecture outline",
      "AI feature and evaluation plan",
      "Custom software for the agreed scope",
      "Test notes, limitations and operating documentation",
    ],
    outcomes: [
      { title: "A defined product direction", copy: "A shared understanding of the problem, intended users and role of AI in the product." },
      { title: "A scope the team can review", copy: "Priorities, assumptions, dependencies and decision points are visible before and during delivery." },
      { title: "Software built around real work", copy: "The agreed user experience and technical components support the selected workflow." },
      { title: "Clearer operational ownership", copy: "The team receives guidance on use, limitations, review and ongoing maintenance." },
    ],
    measurement:
      "We agree product measures that fit the use case, such as task completion, workflow time, output acceptance, correction rates or user feedback. Baselines and data access are checked before a target is set; no fixed productivity or revenue gain is guaranteed.",
    considerations: {
      title: "Data, access and ownership",
      copy: "A custom AI application depends on the quality and permissions of its data, the availability of integrations and a clear owner for decisions made with its outputs.",
      points: [
        "Use only data and knowledge sources that the client is authorized to provide.",
        "Confirm account access, API availability, hosting and third-party terms before build commitments.",
        "Define which outputs require human review and how uncertain or sensitive cases are handled.",
        "Agree ongoing model, software, infrastructure and support costs separately.",
      ],
    },
    faqs: [
      { question: "When does a business need custom AI software?", answer: "Custom development may be suitable when a specific workflow or user need cannot be handled well by an existing product. Discovery should compare a custom build with configuration or an off-the-shelf option first." },
      { question: "Can you connect the software to our existing systems?", answer: "We can assess integrations as part of discovery. The scope depends on available APIs, account permissions, data policies and the technical constraints of each system." },
      { question: "Who owns the software and its source code?", answer: "Ownership, licensing, third-party components, hosting and handover terms are agreed in the project proposal before development begins." },
    ],
    related: ["generative-ai-development", "ai-integration-optimization", "ai-agents-copilots"],
    serviceLinks: [
      { title: "Explore AI automation and customer relationships", href: "/services/ai-automation-customer-relationships/" },
    ],
    legacyAnchor: "custom-ai-software-development",
  },
  {
    slug: "generative-ai-development",
    name: "Generative AI Development",
    summary: "Plan and develop generative AI features around approved knowledge and useful workflows.",
    headline: "Make generative AI useful, grounded and ready for real work.",
    description:
      "Define where generative AI can support your team, what information it may use, how outputs will be evaluated and where a person should review the result.",
    metaTitle: "Generative AI Development Services | Evo Smart Technologies",
    metaDescription:
      "Plan generative AI applications, model selection, approved knowledge, prompt design and output evaluation with Evo Smart Technologies.",
    image: "/images/gen-ai-sculpture.webp",
    imageAlt: "AI-generated conceptual sculpture representing generative AI design",
    promise: "Turn a broad generative AI opportunity into a focused use case, evaluation plan and practical delivery path.",
    whyItMatters:
      "Generative models can produce fluent but inaccurate or inconsistent outputs. A useful implementation starts with a bounded task, approved sources, evaluation criteria and clear responsibility for review.",
    workCovers: [
      { title: "Generative AI use-case discovery", copy: "Identify the task, users, expected outputs and business context where generative AI may help." },
      { title: "Model and platform assessment", copy: "Compare relevant model and platform options against the use case, data needs, access and operating constraints." },
      { title: "Knowledge and prompt design", copy: "Plan approved source material, instructions, response boundaries and examples that guide the workflow." },
      { title: "Output evaluation", copy: "Define representative test prompts and review outputs for relevance, accuracy, consistency and known limitations." },
      { title: "Application and workflow integration", copy: "Scope how an AI feature fits the existing user journey, tools and human review process." },
      { title: "Monitoring and documentation", copy: "Document ownership, update routines, exception handling and the signals needed for ongoing review." },
    ],
    process: [
      { title: "Discover", copy: "Understand the task, users, approved information, data sensitivity and risks of an incorrect output." },
      { title: "Strategize", copy: "Select a suitable model approach, define response boundaries and agree an evaluation method." },
      { title: "Execute", copy: "Prototype or build the agreed feature, test realistic scenarios and review the experience with stakeholders." },
      { title: "Optimize", copy: "Use evaluation results and user feedback to refine instructions, source material and workflow ownership." },
    ],
    deliverables: [
      "Generative AI use-case and feasibility brief",
      "Model and platform assessment criteria",
      "Approved knowledge and prompt requirements",
      "Evaluation scenarios and output review notes",
      "Implementation scope and operating guidance",
    ],
    outcomes: [
      { title: "A focused use case", copy: "A clear understanding of what the AI feature should do and where it should not be used." },
      { title: "More grounded outputs", copy: "Instructions and approved sources designed to support relevant, reviewable responses." },
      { title: "A repeatable evaluation approach", copy: "Representative scenarios help the team examine output behaviour before relying on it." },
      { title: "A practical delivery path", copy: "Decisions, dependencies and ownership are documented for the next implementation step." },
    ],
    measurement:
      "Evaluation can include task success, factual support against approved sources, output consistency, correction rates and user review. The right indicators depend on the use case and do not imply that a generative model is error-free.",
    considerations: {
      title: "Model behaviour and approved knowledge",
      copy: "Generative AI can produce unsupported or unsuitable content. The design must make limitations visible and retain people in decisions where the cost of error matters.",
      points: [
        "Confirm which information may be sent to a model provider and under what terms.",
        "Set boundaries for unsupported questions, sensitive topics and uncertain outputs.",
        "Test varied and adversarial inputs relevant to the intended workflow.",
        "Define who maintains source content, prompts, tests and model configuration.",
      ],
    },
    faqs: [
      { question: "Can generative AI answer from our own documents?", answer: "It may be possible to ground an experience in approved business information. The approach depends on the content quality, permissions, retrieval requirements and selected platform." },
      { question: "Can you guarantee that AI-generated answers are accurate?", answer: "No. Models can make mistakes. We can define approved sources, evaluation scenarios, response boundaries and human review to help manage risk, but these do not make outputs infallible." },
      { question: "Do you choose the AI model before discovery?", answer: "Not by default. We first understand the use case, data, quality needs, operating environment and constraints, then assess suitable options." },
    ],
    related: ["custom-ai-software-development", "ai-agents-copilots", "responsible-ai-validation"],
    serviceLinks: [
      { title: "Explore AI automation and customer relationships", href: "/services/ai-automation-customer-relationships/" },
    ],
    legacyAnchor: "generative-ai-development-services",
  },
  {
    slug: "ai-agents-copilots",
    name: "AI Agents & Copilots",
    summary: "Design bounded assistants and agent workflows with clear permissions and human oversight.",
    headline: "Give AI a useful role—and keep people in control.",
    description:
      "Map the tasks an AI agent or copilot may support, the tools and information it can access, how its work is reviewed and when it must hand off to a person.",
    metaTitle: "AI Agent & Copilot Development Services | Evo Smart Technologies",
    metaDescription:
      "Design AI agents and copilots for defined business workflows with scoped tools, approved knowledge, human oversight and evaluation from Evo Smart Technologies.",
    image: "/images/gen-ai-sculpture.webp",
    imageAlt: "AI-generated conceptual sculpture representing an AI assistant workflow",
    promise: "Design assistants around bounded tasks, controlled access and a clear path for human review.",
    whyItMatters:
      "An agent that can access tools or act on information needs explicit boundaries. Clear permissions, confirmation steps and recovery paths help keep automation aligned with the people responsible for the workflow.",
    workCovers: [
      { title: "Task and role definition", copy: "Identify the work an agent or copilot can support, the user it serves and the decisions that remain human-owned." },
      { title: "Knowledge and context design", copy: "Plan approved instructions, source material and context required for the selected tasks." },
      { title: "Tool and permission boundaries", copy: "Specify which systems or actions are available, what requires confirmation and what must remain inaccessible." },
      { title: "Conversation and handoff flows", copy: "Design user interactions, uncertainty responses, escalation conditions and ways to recover from incomplete requests." },
      { title: "Agent evaluation", copy: "Test realistic tasks, edge cases, tool use and handoffs against agreed quality and safety expectations." },
      { title: "Operational monitoring", copy: "Define owners, review signals, change controls and maintenance practices for the deployed workflow." },
    ],
    process: [
      { title: "Discover", copy: "Map the task, users, systems, data sensitivity, permission model and current human checkpoints." },
      { title: "Strategize", copy: "Define agent boundaries, allowed tools, approval steps, evaluation scenarios and fallback behaviour." },
      { title: "Execute", copy: "Build or prototype the agreed workflow in stages, validating tool use and handoffs with representative cases." },
      { title: "Optimize", copy: "Review outcomes, exceptions and feedback before adjusting instructions, permissions or task scope." },
    ],
    deliverables: [
      "Agent use-case and responsibility map",
      "Approved knowledge and context requirements",
      "Tool permissions and human approval rules",
      "Conversation flows and exception scenarios",
      "Evaluation notes and operational guidance",
    ],
    outcomes: [
      { title: "A bounded assistant role", copy: "Users understand what the agent can support and which decisions stay with people." },
      { title: "Clearer tool governance", copy: "Access and actions are scoped to the agreed workflow rather than assumed to be unrestricted." },
      { title: "More dependable handoffs", copy: "Uncertainty, exceptions and sensitive requests have a defined route to a responsible person." },
      { title: "A reviewable operating model", copy: "Evaluation and ownership guidance support monitoring after the initial delivery." },
    ],
    measurement:
      "Possible indicators include task completion, tool-call correctness, approval frequency, escalation quality, correction rates and user feedback. We select measures with your team and do not treat autonomy or volume as proof of quality.",
    considerations: {
      title: "Permissions and human oversight",
      copy: "AI agents should receive only the access needed for their defined tasks. Any action that affects customers, records or business decisions must have an agreed owner and confirmation policy.",
      points: [
        "Use least-privilege access and confirm system permissions before integration.",
        "Require human approval for consequential or irreversible actions where appropriate.",
        "Test prompt injection, conflicting instructions, missing context and tool failures.",
        "Document monitoring, incident response and changes to agent instructions or tools.",
      ],
    },
    faqs: [
      { question: "What is the difference between an AI agent and a copilot?", answer: "A copilot usually assists a person inside a task, while an agent may perform a bounded sequence of steps. The exact distinction depends on the product; both need clear scope, permissions and review." },
      { question: "Can an AI agent take actions in our business systems?", answer: "Potentially, if the platform and APIs allow it and the permissions are approved. Actions, confirmation requirements and recovery paths are defined before an agent is connected to operational systems." },
      { question: "Will the agent work without human supervision?", answer: "That depends on the task and risk. We define what can be automated, what requires approval and which cases should always be handed to a person." },
    ],
    related: ["generative-ai-development", "custom-ai-software-development", "ai-integration-optimization"],
    serviceLinks: [
      { title: "Explore AI automation and customer relationships", href: "/services/ai-automation-customer-relationships/" },
    ],
    legacyAnchor: "ai-agent-solutions",
  },
  {
    slug: "ai-integration-optimization",
    name: "AI Integration & Optimization",
    summary: "Connect approved AI capabilities to existing systems and improve how they operate.",
    headline: "Connect AI to the systems and workflows your team already uses.",
    description:
      "Assess integration requirements, data flow, permissions and operational fit before connecting AI capabilities to business systems or refining an existing implementation.",
    metaTitle: "AI Integration & Optimization Services | Evo Smart Technologies",
    metaDescription:
      "Plan and improve AI integrations with system discovery, data-flow design, API requirements, testing and operational monitoring from Evo Smart Technologies.",
    image: "/images/services/platforms.webp",
    imageAlt: "Connected digital platform elements representing integrated AI systems",
    promise: "Make integrations understandable, testable and aligned with the real workflow they are meant to support.",
    whyItMatters:
      "An AI feature can be technically available yet fail to fit how teams work. System access, data quality, latency, failures and ownership all affect whether an integration is safe and useful to operate.",
    workCovers: [
      { title: "Current system assessment", copy: "Review platforms, workflow owners, data sources and existing AI tools involved in the proposed integration." },
      { title: "Integration and API requirements", copy: "Document supported endpoints, account access, permissions, rate limits and third-party dependencies to confirm." },
      { title: "Data-flow and architecture planning", copy: "Map what information moves between systems, why it is needed and how errors or delays should be handled." },
      { title: "AI workflow integration", copy: "Plan how model inputs and outputs fit into the application or business process, including human review where needed." },
      { title: "Testing and optimization", copy: "Test representative scenarios, failure states and performance signals, then prioritize improvements." },
      { title: "Monitoring and handover", copy: "Define operational owners, alerts, documentation and maintenance expectations for the agreed integration." },
    ],
    process: [
      { title: "Discover", copy: "Understand the current architecture, workflow, users, data sensitivity and integration objective." },
      { title: "Strategize", copy: "Agree system boundaries, integration approach, dependencies, fallback behaviour and quality measures." },
      { title: "Execute", copy: "Implement or coordinate the scoped integration in an approved environment and test normal and failure cases." },
      { title: "Optimize", copy: "Review reliability, workflow fit and available performance data to prioritize improvements." },
    ],
    deliverables: [
      "System and workflow assessment",
      "Integration requirements and dependency register",
      "Data-flow and permission recommendations",
      "Test scenarios and failure-handling notes",
      "Monitoring and handover documentation",
    ],
    outcomes: [
      { title: "Visible dependencies", copy: "Teams understand the systems, permissions and vendors an integration depends on." },
      { title: "A clearer data path", copy: "Information movement and purpose are documented for technical and operational review." },
      { title: "More useful testing", copy: "Normal, incomplete and failure scenarios are considered before the workflow is relied on." },
      { title: "Defined operational ownership", copy: "Monitoring, issue escalation and ongoing maintenance have named responsibilities." },
    ],
    measurement:
      "We can review indicators such as integration success, error rates, response latency, workflow completion and handoff frequency where the relevant systems expose reliable data. Benchmarks and targets are agreed after the environment is understood.",
    considerations: {
      title: "Access, APIs and production readiness",
      copy: "Integration work depends on vendor capabilities, approved accounts, technical access and the client's security and data policies.",
      points: [
        "Verify API availability, authentication and service limits before committing to a design.",
        "Confirm data handling, retention and residency requirements with the responsible client team.",
        "Test in a suitable environment before production use and plan rollback or fallback behaviour.",
        "Agree third-party fees, hosting, monitoring and support responsibilities separately.",
      ],
    },
    faqs: [
      { question: "Can you integrate AI with our CRM or internal platform?", answer: "We can assess the integration requirements and available APIs. Feasibility depends on vendor capability, account permissions, data policies and the systems involved." },
      { question: "Can you optimize an AI workflow that is already live?", answer: "Yes. We can review the workflow, available logs, user feedback and failure cases, then recommend a prioritized improvement plan." },
      { question: "Do you need access to production data to plan an integration?", answer: "Not always. Discovery can often begin with system documentation, sample data or a sandbox. Any access to live or personal data must be explicitly authorized and governed." },
    ],
    related: ["custom-ai-software-development", "ai-agents-copilots", "website-performance-accessibility"],
    serviceLinks: [
      { title: "Explore AI automation and customer relationships", href: "/services/ai-automation-customer-relationships/" },
    ],
    legacyAnchor: "ai-system-integration-optimization",
  },
  {
    slug: "ai-consulting",
    name: "AI Consulting",
    summary: "Identify useful AI opportunities and create a practical, evidence-led roadmap.",
    headline: "Find the AI opportunity worth doing first.",
    description:
      "Assess your goals, processes, data and current technology to prioritize realistic AI use cases and map the decisions required before implementation.",
    metaTitle: "AI Consulting & Strategy Services | Evo Smart Technologies",
    metaDescription:
      "Get practical AI consulting for use-case discovery, readiness assessment, model and platform evaluation, governance and an implementation roadmap from Evo Smart Technologies.",
    image: "/images/studio/service-strategy.webp",
    imageAlt: "Strategy workshop materials arranged for a technology planning session",
    promise: "Give your team a grounded view of where AI may help, what it depends on and how to move forward responsibly.",
    whyItMatters:
      "Teams can spend time evaluating tools before confirming the problem. A structured AI assessment helps compare opportunities against business value, data readiness, risk, feasibility and the capacity to operate a solution.",
    workCovers: [
      { title: "Business and workflow discovery", copy: "Understand goals, current processes, users, systems and the friction the team wants to address." },
      { title: "AI opportunity assessment", copy: "Identify candidate use cases and compare them by relevance, feasibility, dependencies and potential risk." },
      { title: "Readiness and data review", copy: "Review available data, ownership, quality, access and process maturity at a planning level." },
      { title: "Platform and model evaluation", copy: "Define decision criteria for relevant AI platforms, models and implementation approaches." },
      { title: "Governance and operating roles", copy: "Outline approval, privacy, human review, vendor and maintenance questions for the client to resolve." },
      { title: "Roadmap and next-step planning", copy: "Sequence discovery, prototyping and implementation decisions into a practical plan with dependencies." },
    ],
    process: [
      { title: "Discover", copy: "Meet stakeholders, review workflows and clarify business outcomes, data and technology constraints." },
      { title: "Strategize", copy: "Assess opportunities against value, feasibility, risk and operating readiness, then prioritize the next steps." },
      { title: "Execute", copy: "Deliver the agreed assessment, workshops, decision framework or proof-of-concept scope." },
      { title: "Optimize", copy: "Review new evidence and update priorities as requirements, technology and organizational readiness evolve." },
    ],
    deliverables: [
      "AI readiness and workflow findings",
      "Prioritized use-case shortlist with assumptions",
      "Model and platform evaluation criteria",
      "Governance and operating questions for review",
      "Sequenced roadmap with dependencies and next steps",
    ],
    outcomes: [
      { title: "A shared view of the problem", copy: "Stakeholders align on the business need before choosing a model or vendor." },
      { title: "Prioritized opportunities", copy: "Candidate use cases are compared against practical considerations and dependencies." },
      { title: "Better-informed technology choices", copy: "Decision criteria help teams assess platforms and proposals against their context." },
      { title: "A practical roadmap", copy: "The next discovery, prototype or implementation step has clearer ownership and rationale." },
    ],
    measurement:
      "Consulting progress can be measured through agreed decisions, validated assumptions, readiness findings and prioritised use cases. Business impact measures are set for a selected use case before build or rollout, not assumed from the strategy alone.",
    considerations: {
      title: "Recommendations are not implementation guarantees",
      copy: "AI consulting identifies options and requirements. Delivery feasibility, legal review, security approval, platform access and implementation costs need confirmation for each use case.",
      points: [
        "Include the teams responsible for data, security, operations and customer experience.",
        "Validate vendor terms and technical claims independently before procurement decisions.",
        "Treat estimated value as an assumption until it is tested against a baseline.",
        "Assign an accountable owner for each recommendation before moving into delivery.",
      ],
    },
    faqs: [
      { question: "What does an AI consultant help a business decide?", answer: "AI consulting can help define a business problem, assess use cases and readiness, compare technical options, identify risks and plan practical next steps." },
      { question: "Do we need a data science team to start?", answer: "No. Discovery can begin with business workflows and available information. Specialist data or engineering work may be needed later, depending on the selected use case." },
      { question: "Will an AI roadmap guarantee return on investment?", answer: "No. A roadmap can make assumptions, dependencies and measures explicit, but the actual return depends on implementation, adoption, costs and business conditions." },
    ],
    related: ["custom-ai-software-development", "generative-ai-development", "responsible-ai-validation"],
    serviceLinks: [
      { title: "Explore AI automation and customer relationships", href: "/services/ai-automation-customer-relationships/" },
      { title: "Explore brand and market direction", href: "/services/brand-marketing-strategy/" },
    ],
    legacyAnchor: "ai-consulting-services",
  },
  {
    slug: "responsible-ai-validation",
    name: "Responsible AI Validation",
    summary: "Test AI behaviour against agreed quality, safety and human-review expectations.",
    headline: "Test the behaviour. Understand the limits. Keep accountability clear.",
    description:
      "Create a proportionate validation plan for an AI workflow, including representative test cases, output review, uncertainty handling and ongoing ownership.",
    metaTitle: "Responsible AI Validation & Testing | Evo Smart Technologies",
    metaDescription:
      "Plan responsible AI validation with test scenarios, output evaluation, human oversight, risk considerations and monitoring guidance from Evo Smart Technologies.",
    image: "/images/gen-ai-sculpture.webp",
    imageAlt: "AI-generated conceptual sculpture representing responsible AI validation",
    promise: "Help teams examine how an AI system behaves before and during use, with limitations and responsibilities documented.",
    whyItMatters:
      "A model that performs well on a few examples may still fail on unusual inputs, biased data or changing conditions. Validation makes the intended use, test evidence and remaining risks easier to discuss.",
    workCovers: [
      { title: "Intended-use and risk framing", copy: "Document the users, decisions, affected groups and potential impact of incorrect or unsuitable outputs." },
      { title: "Evaluation criteria", copy: "Agree what useful, supported, safe and consistent behaviour means for the selected use case." },
      { title: "Representative test scenarios", copy: "Build test cases for common requests, missing context, edge cases and known risk conditions." },
      { title: "Output and workflow review", copy: "Review responses, tool use, human handoffs and exception behaviour against the agreed criteria." },
      { title: "Human oversight and escalation", copy: "Clarify who reviews consequential outputs and how uncertainty, complaints or failures are handled." },
      { title: "Monitoring and change guidance", copy: "Set expectations for re-testing, incident review and changes to data, prompts, models or workflows." },
    ],
    process: [
      { title: "Discover", copy: "Understand the use case, affected users, data, system boundaries and existing approval or review processes." },
      { title: "Strategize", copy: "Set evaluation criteria, test coverage, risk priorities and human oversight expectations." },
      { title: "Execute", copy: "Run agreed scenarios, document observations and identify failures or gaps that need attention." },
      { title: "Optimize", copy: "Prioritize mitigations, re-test changes and establish an owner for future reviews." },
    ],
    deliverables: [
      "Intended-use and risk review notes",
      "Evaluation criteria and representative test set",
      "Output and workflow findings with limitations",
      "Human oversight and escalation recommendations",
      "Re-testing and monitoring guidance",
    ],
    outcomes: [
      { title: "More visible limitations", copy: "Stakeholders can see where the system performs well and where it needs safeguards or changes." },
      { title: "A repeatable review method", copy: "Test scenarios and criteria make future evaluations easier to compare." },
      { title: "Clearer accountability", copy: "Owners understand who reviews outputs, exceptions and material changes." },
      { title: "Better-informed release decisions", copy: "Evidence and unresolved concerns are available to the people responsible for approval." },
    ],
    measurement:
      "Validation measures can include supported-answer rate, task success, error severity, escalation quality, subgroup performance where appropriate and repeatability across test runs. Criteria must be selected for the intended use and do not constitute a universal certification.",
    considerations: {
      title: "Validation is not a certification",
      copy: "A scoped review can provide evidence about tested behaviour, but it does not certify legal compliance, eliminate all risk or guarantee future performance.",
      points: [
        "Define the system version, intended use and test environment covered by the review.",
        "Use representative and authorized data, with privacy and access controls confirmed.",
        "Separate observed evidence from assumptions and untested scenarios.",
        "Keep a client-owned approval process for release and ongoing operation.",
      ],
    },
    faqs: [
      { question: "Does responsible AI validation certify our system as compliant?", answer: "No. This service can help evaluate behaviour and document risks against an agreed scope, but it is not legal advice or a regulatory certification." },
      { question: "What should be tested in an AI system?", answer: "Testing depends on intended use. It may include accuracy, unsupported outputs, robustness, access boundaries, fairness concerns, uncertainty handling and human escalation." },
      { question: "Can validation happen after launch?", answer: "Yes. A live system can be reviewed using approved logs, test environments and user feedback. Access and data handling must be authorized, and findings are limited to the evidence available." },
    ],
    related: ["ai-consulting", "generative-ai-development", "ai-agents-copilots"],
    serviceLinks: [
      { title: "Explore AI automation and customer relationships", href: "/services/ai-automation-customer-relationships/" },
    ],
    legacyAnchor: "responsible-ai-validation",
  },
  {
    slug: "website-performance-accessibility",
    name: "Website Performance & Accessibility",
    summary: "Review speed, usability and accessibility barriers in digital experiences.",
    headline: "Make your website easier to use, reach and improve.",
    description:
      "Assess website performance and accessibility, identify practical issues and prioritize improvements that support a more usable experience across devices.",
    metaTitle: "Website Performance & Accessibility Services | Evo Smart Technologies",
    metaDescription:
      "Review website speed, Core Web Vitals, responsive behaviour and accessibility barriers with a prioritized improvement plan from Evo Smart Technologies.",
    image: "/images/services/platforms.webp",
    imageAlt: "Connected digital platform elements representing a responsive website experience",
    promise: "Turn performance and accessibility findings into a practical improvement plan your team can act on.",
    whyItMatters:
      "Slow or difficult interfaces can make useful content harder to reach. Reviewing performance and accessibility together helps teams prioritize barriers that affect real tasks, devices and assistive technology.",
    workCovers: [
      { title: "Performance assessment", copy: "Review loading behaviour, page weight, rendering and available Core Web Vitals data for representative pages." },
      { title: "Responsive experience review", copy: "Check key layouts and interactions across agreed viewport sizes and device conditions." },
      { title: "Accessibility review", copy: "Assess semantic structure, keyboard access, labels, contrast and selected screen-reader workflows against agreed criteria." },
      { title: "Technical and content findings", copy: "Identify issues in media, scripts, page structure and content that may affect usability or loading." },
      { title: "Prioritized recommendations", copy: "Group findings by user impact, effort and technical dependency to help plan remediation." },
      { title: "Retesting and handover", copy: "Recheck agreed fixes and document remaining issues, limitations and next steps." },
    ],
    process: [
      { title: "Discover", copy: "Select representative journeys, devices, pages and success criteria with the people responsible for the website." },
      { title: "Strategize", copy: "Choose review methods, accessibility checks, performance signals and priorities for the agreed scope." },
      { title: "Execute", copy: "Assess the experience, record reproducible findings and recommend practical technical or content changes." },
      { title: "Optimize", copy: "Retest agreed changes and use available monitoring to identify follow-up improvements." },
    ],
    deliverables: [
      "Performance and accessibility review scope",
      "Prioritized findings with reproduction notes",
      "Recommendations for agreed technical and content issues",
      "Retest notes for the changes in scope",
      "Ongoing monitoring and ownership suggestions",
    ],
    outcomes: [
      { title: "A clearer issue backlog", copy: "Teams can see which problems affect important journeys and what should be addressed first." },
      { title: "More inclusive interactions", copy: "Recommendations focus on making essential content and actions more usable for a wider range of people." },
      { title: "A better performance baseline", copy: "Representative measurements help teams compare future changes with the starting point." },
      { title: "A repeatable quality routine", copy: "Retesting and monitoring guidance can support ongoing website improvement." },
    ],
    measurement:
      "Measures may include field or lab performance data, task completion, keyboard and screen-reader findings, contrast checks and the number or severity of issues resolved. Results depend on the pages, devices, test methods and access included in the review.",
    considerations: {
      title: "Accessibility scope and conformance",
      copy: "An assessment covers the agreed pages, journeys and test methods. It is not a guarantee of legal compliance or a substitute for specialist review where required.",
      points: [
        "Agree which standards and success criteria are relevant to the project.",
        "Include disabled users or specialist testing where the project requires direct user research.",
        "Review third-party widgets and embedded tools separately when their source is outside the site team's control.",
        "Plan for ongoing checks as content, design and dependencies change.",
      ],
    },
    faqs: [
      { question: "Do you guarantee WCAG compliance?", answer: "No. We can review an agreed scope against selected accessibility criteria and document findings, but an assessment cannot guarantee total or ongoing legal conformance." },
      { question: "Can you improve performance without rebuilding the site?", answer: "Often, yes. The assessment identifies options such as media optimization, script review or rendering improvements. Feasibility depends on the current platform and codebase." },
      { question: "Will you retest fixes after the review?", answer: "Retesting can be included for agreed pages and changes. The scope defines what is checked and how remaining issues are documented." },
    ],
    related: ["websites-commerce", "ai-integration-optimization"],
    serviceLinks: [
      { title: "Explore website and commerce experiences", href: "/technology-services/websites-commerce/" },
      { title: "Explore SEO and AI search visibility", href: "/services/seo-ai-search-visibility/" },
    ],
  },
];

export const technologyServiceSlugs = technologyServices.map((service) => service.slug);
