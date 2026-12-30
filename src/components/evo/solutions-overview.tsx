import Link from "next/link";
import { ArrowIcon, EvoButton, Eyebrow, FaqList, FinalCta, SectionHeading, SmartImage, TextLink } from "./ui";
import SolutionsSpotlightVideo from "./solutions-spotlight-video";

const solutionAreas = [
  {
    id: "strategy",
    number: "01",
    label: "Brand & strategy",
    title: "Give your business a story people can understand and remember.",
    description:
      "Bring your positioning, audience insight and marketing priorities into one clear direction your team can use.",
    image: "/images/case-studies/coffee.webp",
    imageAlt: "Coffee and baked goods arranged for a warm, customer-focused brand concept",
    visualLabel: "BRAND DIRECTION / CONCEPT VISUAL",
    capabilities: ["Brand discovery and positioning", "Audience and customer insight", "Message architecture and marketing roadmap"],
    link: "/services/brand-marketing-strategy/",
    linkLabel: "Explore brand and marketing strategy",
  },
  {
    id: "websites",
    number: "02",
    label: "Websites & commerce",
    title: "Make the next click feel like the right one.",
    description:
      "Plan, design and develop a responsive digital experience that makes your offer clear, works across screens and helps customers take the next step.",
    image: "/images/case-studies/retail.webp",
    imageAlt: "Mobile grocery storefront concept illustrating a simple ecommerce shopping journey",
    visualLabel: "DIGITAL COMMERCE / CONCEPT VISUAL",
    capabilities: ["Information architecture, UI/UX and content flow", "Responsive websites and ecommerce", "Performance, accessibility and integrations"],
    link: "/works/",
    linkLabel: "Explore related work",
  },
  {
    id: "marketing",
    number: "03",
    label: "Digital marketing",
    title: "Connect attention to meaningful business momentum.",
    description:
      "Coordinate content, social, search and paid campaigns around the audience journey, a clear objective and useful measures.",
    image: "/images/studio/hero-fitness.webp",
    imageAlt: "Fitness campaign photography showing a person training in a studio",
    visualLabel: "CAMPAIGN CREATIVE / CONCEPT VISUAL",
    capabilities: ["Social strategy, content and community", "SEO, paid media and campaign delivery", "Publishing, testing and performance reporting"],
    link: "/services/",
    linkLabel: "Explore marketing services",
  },
  {
    id: "automation",
    number: "04",
    label: "AI & automation",
    title: "Remove process friction without losing the human touch.",
    description:
      "Map customer and team journeys, then shape useful AI and automation workflows with clear handoffs, guardrails and quality checks.",
    image: "/images/services/innovation.webp",
    imageAlt: "Abstract visual representing applied AI and connected business workflows",
    visualLabel: "APPLIED AI / ILLUSTRATIVE VISUAL",
    capabilities: ["AI agents and customer chat assistants", "CRM, lead routing and follow-up", "WhatsApp and business-process automation"],
    link: "/services/ai-automation-customer-relationships/",
    linkLabel: "Explore AI and customer relationship services",
  },
];

const highlightedSolutions = [
  {
    number: "01",
    category: "Brand direction",
    title: "Make your brand easier to recognize and choose.",
    description: "Connect positioning, audience insight and creative direction around a story your whole team can use.",
    video: "/videos/solutions/brand-culture.mp4",
    poster: "/images/case-studies/coffee.webp",
    href: "/solutions/brand-market-direction/",
    linkLabel: "Explore brand and market direction",
  },
  {
    number: "02",
    category: "Media & performance",
    title: "Bring campaign creative closer to the result.",
    description: "Align production, paid channels and conversion measurement around one clear campaign objective.",
    video: "/videos/solutions/media-performance.mp4",
    poster: "/images/case-studies/retail.webp",
    href: "/solutions/demand-campaign-performance/",
    linkLabel: "Explore demand and campaign performance",
  },
  {
    number: "03",
    category: "Content, media & creators",
    title: "Create content that earns attention—and gives every channel a role.",
    description: "Bring production, talent and publishing together around a clear creative brief.",
    video: "/videos/solutions/marketing-operations.mp4",
    poster: "/images/studio/hero-fitness.webp",
    href: "/solutions/content-media-creators/",
    linkLabel: "Explore content, media and creators",
  },
  {
    number: "04",
    category: "AI-enabled customer journeys",
    title: "Design customer journeys that move faster, with people in control.",
    description: "Shape practical customer workflows with approved information, clear ownership and human handoffs.",
    video: "/videos/solutions/ai-automation.mp4",
    poster: "/images/services/innovation.webp",
    href: "/solutions/ai-enabled-customer-journeys/",
    linkLabel: "Explore AI-enabled customer journeys",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Discover",
    copy: "Understand your business, customers, current experience and the outcome that matters.",
  },
  {
    number: "02",
    title: "Strategize",
    copy: "Agree priorities, scope, responsibilities and practical measures before delivery begins.",
  },
  {
    number: "03",
    title: "Execute",
    copy: "Move through clear milestones and reviews with the right creative and technical expertise.",
  },
  {
    number: "04",
    title: "Optimize",
    copy: "Review what happened, capture what was learned and decide on the next useful improvement.",
  },
];

const faqs = [
  {
    question: "What does Evo mean by solutions?",
    answer:
      "Solutions connect brand strategy, digital experiences, marketing and practical technology around a business goal. The right mix depends on your audience, team and priorities.",
  },
  {
    question: "Can I start with just one area?",
    answer:
      "Yes. You can begin with a focused website, strategy, campaign or automation brief. We will only recommend connected work when it helps achieve the goal.",
  },
  {
    question: "How do you decide the project scope?",
    answer:
      "We start by understanding the desired outcome, existing materials, platforms, timing and stakeholders. Deliverables, responsibilities and fees are then confirmed in a proposal.",
  },
];

export default function SolutionsOverview() {
  return (
    <main id="main" className="evo-page evo-solutions-page">
      <section className="evo-solutions-hero">
        <div className="evo-shell">
          <div className="evo-solutions-hero-grid">
            <div className="evo-solutions-hero-copy">
              <Eyebrow light>Solutions / Strategy, digital and technology</Eyebrow>
              <h1>Make the next move <span>make sense.</span></h1>
              <p>
                Bring brand, digital experiences, marketing and practical automation together around what your business needs next.
              </p>
              <div className="evo-solutions-hero-actions">
                <EvoButton href="#websites" variant="lime">Explore solutions</EvoButton>
                <Link href="/contact/" className="evo-solutions-hero-link">
                  Talk through your goal <ArrowIcon diagonal={false} />
                </Link>
              </div>
            </div>
            <div className="evo-solutions-hero-visual">
              <SmartImage
                src="/images/services/platforms.webp"
                alt="Connected digital platform elements representing a joined-up customer experience"
                sizes="(max-width: 900px) 100vw, 48vw"
              />
              <span className="evo-solutions-hero-stamp">EVO / CONNECTED BY DESIGN</span>
              <div className="evo-solutions-hero-caption">
                <span>BRAND</span><i /><span>DIGITAL</span><i /><span>AI</span>
              </div>
            </div>
          </div>
          <nav className="evo-solutions-index" aria-label="Explore solution areas">
            {solutionAreas.map((solution) => (
              <a href={`#${solution.id}`} key={solution.id}>
                <span>{solution.number}</span>
                <strong>{solution.label}</strong>
                <ArrowIcon />
              </a>
            ))}
          </nav>
        </div>
      </section>

      <section className="evo-section evo-highlighted-solutions" id="highlighted-solutions">
        <div className="evo-shell">
          <SectionHeading
            eyebrow="Highlighted solutions"
            title="Connected thinking. Clear business outcomes."
            copy="Explore a few ways Evo brings strategy, creative, media and technology together around the work that matters."
          />
          <div className="evo-highlighted-grid">
            {highlightedSolutions.map((solution) => (
              <article className="evo-highlighted-card" key={solution.number}>
                <SolutionsSpotlightVideo src={solution.video} poster={solution.poster} />
                <div className="evo-highlighted-card-top">
                  <span>{solution.number} / EVO SOLUTION</span>
                  <span>{solution.category}</span>
                </div>
                <div className="evo-highlighted-card-copy">
                  <h3>{solution.title}</h3>
                  <p>{solution.description}</p>
                  <Link href={solution.href}>
                    {solution.linkLabel} <ArrowIcon />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {solutionAreas.map((solution, index) => (
        <section
          className={`evo-section evo-solutions-detail${index % 2 === 1 ? " is-reversed" : ""}${index === 1 || index === 3 ? " is-paper" : ""}`}
          id={solution.id}
          key={solution.id}
        >
          <div className="evo-shell evo-solutions-detail-grid">
            <div className="evo-solutions-visual">
              <SmartImage
                src={solution.image}
                alt={solution.imageAlt}
                sizes="(max-width: 900px) 100vw, 50vw"
              />
              <span>{solution.visualLabel}</span>
              {solution.id === "automation" && <span id="ai-chat-bot" className="evo-solutions-anchor-alias" aria-hidden="true" />}
            </div>
            <div className="evo-solutions-detail-copy">
              <Eyebrow>{solution.number} / {solution.label}</Eyebrow>
              <h2>{solution.title}</h2>
              <p>{solution.description}</p>
              <ul className="evo-solutions-capabilities">
                {solution.capabilities.map((capability) => (
                  <li key={capability}><span aria-hidden="true" />{capability}</li>
                ))}
              </ul>
              <TextLink href={solution.link}>{solution.linkLabel}</TextLink>
            </div>
          </div>
        </section>
      ))}

      <section className="evo-section evo-solutions-process" id="process">
        <div className="evo-shell">
          <div className="evo-solutions-process-heading">
            <div>
              <Eyebrow light>One clear process</Eyebrow>
              <h2>Good work moves forward with clarity.</h2>
            </div>
            <p>Whichever solution you start with, the next steps, decisions and responsibilities stay visible.</p>
          </div>
          <div className="evo-solutions-process-grid">
            {processSteps.map((step) => (
              <article key={step.number}>
                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="evo-section evo-solutions-faq">
        <div className="evo-shell">
          <SectionHeading
            eyebrow="A good place to start"
            title="Choose the outcome. We will shape the scope."
            copy="A few useful answers before you bring us your brief."
          />
          <FaqList items={faqs} />
        </div>
      </section>

      <div id="contact" className="evo-solutions-contact">
        <FinalCta
          title="Start with the challenge. We will help connect the right pieces."
          copy="Tell us what you want to improve, build or make easier. We will help you find a practical next step."
          label="Talk through your brief"
        />
      </div>
    </main>
  );
}
