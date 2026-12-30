import Link from "next/link";
import {
  ArrowIcon,
  EvoButton,
  Eyebrow,
  FaqList,
  FinalCta,
  Reveal,
  SectionHeading,
  SmartImage,
} from "./ui";
import { technologyServices } from "./technology-service-data";

const groups = [
  {
    title: "Custom Software & Digital Platforms",
    description: "Design, build and improve the digital products and platforms people rely on.",
    slugs: ["websites-commerce", "custom-ai-software-development"],
  },
  {
    title: "Data, AI & Automation",
    description: "Bring AI capabilities into defined business workflows with suitable controls.",
    slugs: ["generative-ai-development", "ai-agents-copilots", "ai-integration-optimization"],
  },
  {
    title: "Consulting Services",
    description: "Make clearer technology decisions before investing in delivery.",
    slugs: ["ai-consulting"],
  },
  {
    title: "Quality Assurance & Testing",
    description: "Review digital experiences and AI behaviour against agreed expectations.",
    slugs: ["responsible-ai-validation", "website-performance-accessibility"],
  },
];

const relatedServices = [
  {
    label: "Customer relationship automation",
    description: "Map lead flows, follow-ups and human handoffs.",
    href: "/services/ai-automation-customer-relationships/#capability-crm-recommendations",
  },
];

const faqs = [
  {
    question: "Can I start with one technology service?",
    answer:
      "Yes. You can begin with a focused website, AI use case, integration review or consulting brief. We will only recommend connected work when it supports the goal.",
  },
  {
    question: "Do you work with our existing platforms and systems?",
    answer:
      "We can assess existing platforms as part of discovery. The approach depends on available access, APIs, vendor terms, security requirements and your team's operating needs.",
  },
  {
    question: "Will an AI project guarantee a business result?",
    answer:
      "No. We define a suitable use case and measures, then test and report what the available evidence supports. Outcomes depend on implementation, data, adoption and external factors.",
  },
];

export default function TechnologyServicesOverview() {
  return (
    <main id="main" className="evo-page evo-tech-overview">
      <section className="evo-hub-hero evo-tech-overview-hero">
        <div className="evo-shell">
          <div className="evo-hub-hero-grid">
            <div className="evo-hub-hero-copy">
              <Eyebrow light>Technology services / Evo Smart Technologies</Eyebrow>
              <h1>Technology that works inside your real business.</h1>
              <p className="evo-hub-hero-headline">Useful digital experiences. Practical AI. Clear ownership.</p>
              <p>
                Explore web, software and AI capabilities shaped around real workflows, existing systems and the people responsible for what happens next.
              </p>
              <div className="evo-hero-actions">
                <EvoButton href="#technology-capabilities" variant="lime">Explore technology services</EvoButton>
                <Link href="/contact/" className="evo-hub-hero-link">Talk through your brief <ArrowIcon /></Link>
              </div>
            </div>
            <div className="evo-hub-hero-image">
              <SmartImage
                src="/images/gen-ai-sculpture.webp"
                alt="AI-generated conceptual sculpture representing thoughtful technology design"
                priority
                sizes="(max-width: 850px) 100vw, 48vw"
              />
              <span>EVO / TECHNOLOGY WITH PURPOSE</span>
            </div>
          </div>
        </div>
      </section>

      <section className="evo-section evo-tech-overview-intro">
        <div className="evo-shell evo-hub-intro-grid">
          <Reveal><Eyebrow>Start with the problem</Eyebrow><h2>Choose technology for a reason.</h2></Reveal>
          <Reveal className="evo-hub-intro-copy">
            <p>
              We begin with the people, process and outcome—not a platform pitch. Then we help shape a delivery scope that fits your context, requirements and team.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="evo-section evo-tech-overview-services" id="technology-capabilities">
        <div className="evo-shell">
          <Reveal>
            <SectionHeading
              eyebrow="Explore our capabilities"
              title="Technology services, connected to the work."
              copy="Each service can stand on its own or connect with another discipline when the brief needs a wider team."
            />
          </Reveal>
          <div className="evo-tech-overview-groups">
            {groups.map((group) => (
              <section className="evo-tech-overview-group" key={group.title}>
                <div className="evo-tech-overview-group-heading">
                  <Eyebrow>{group.title}</Eyebrow>
                  <p>{group.description}</p>
                </div>
                <div className="evo-hub-scope-grid">
                  {group.slugs.map((slug, index) => {
                    const service = technologyServices.find((item) => item.slug === slug);
                    if (!service) return null;
                    return (
                      <Reveal key={service.slug}>
                        <article id={service.legacyAnchor}>
                          <span>{String(index + 1).padStart(2, "0")} / TECHNOLOGY</span>
                          <h3>{service.name}</h3>
                          <p>{service.summary}</p>
                          <Link href={`/technology-services/${service.slug}/`} className="evo-tech-overview-link">
                            Explore service <ArrowIcon />
                          </Link>
                        </article>
                      </Reveal>
                    );
                  })}
                  {group.title === "Data, AI & Automation" && relatedServices.map((service, index) => (
                    <Reveal key={service.href}>
                      <article id="customer-relationship-automation">
                        <span>{String(group.slugs.length + index + 1).padStart(2, "0")} / TECHNOLOGY</span>
                        <h3>{service.label}</h3>
                        <p>{service.description}</p>
                        <Link href={service.href} className="evo-tech-overview-link">
                          Explore service <ArrowIcon />
                        </Link>
                      </article>
                    </Reveal>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>

      <section className="evo-section evo-hub-overview-process">
        <div className="evo-shell">
          <Reveal>
            <SectionHeading
              eyebrow="How we work"
              title="From a real need to a considered next step."
              copy="Technology work moves through clear decisions, review points and responsibilities."
              light
            />
          </Reveal>
          <div className="evo-tech-overview-process-grid">
            {[
              ["01", "Discover", "Understand the people, workflow, existing systems and outcome."],
              ["02", "Strategize", "Choose a suitable direction and agree scope, dependencies and measures."],
              ["03", "Execute", "Deliver the approved work through visible milestones and quality checks."],
              ["04", "Optimize", "Review results, document learning and prioritize the next improvement."],
            ].map(([number, title, copy]) => (
              <Reveal className="evo-tech-overview-process-card" key={number}>
                <span>{number}</span><h3>{title}</h3><p>{copy}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="evo-section evo-hub-overview-faq">
        <div className="evo-shell">
          <Reveal>
            <SectionHeading
              eyebrow="Frequently asked questions"
              title="A few useful things to know."
              copy="We can help clarify the scope, dependencies and next steps before a project begins."
            />
            <FaqList items={faqs} />
          </Reveal>
        </div>
      </section>

      <FinalCta
        title="Have a technology challenge to solve?"
        copy="Tell us what is slowing down your team or what you want to build. We will help identify a practical next step."
        label="Talk through your brief"
      />
    </main>
  );
}
