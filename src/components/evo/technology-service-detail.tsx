import Link from "next/link";
import { ProcessSteps } from "./cards";
import {
  ArrowIcon,
  EvoButton,
  Eyebrow,
  FaqList,
  FinalCta,
  Reveal,
  SectionHeading,
  SmartImage,
  TextLink,
} from "./ui";
import { technologyServices, type TechnologyServiceData } from "./technology-service-data";

const capabilityId = (title: string) =>
  `capability-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;

export default function TechnologyServiceDetail({ service }: { service: TechnologyServiceData }) {
  const related = service.related
    .map((slug) => technologyServices.find((item) => item.slug === slug))
    .filter((item): item is TechnologyServiceData => item !== undefined);

  return (
    <main id="main" className="evo-page evo-hub-detail evo-technology-detail evo-accent-violet">
      <section className="evo-hub-hero">
        <div className="evo-shell">
          <div className="evo-breadcrumbs">
            <Link href="/technology-services/">Technology Services</Link><span>/</span><span>{service.name}</span>
          </div>
          <div className="evo-hub-hero-grid">
            <div className="evo-hub-hero-copy">
              <Eyebrow light>Technology / {service.name}</Eyebrow>
              <h1>{service.name}</h1>
              <p className="evo-hub-hero-headline">{service.headline}</p>
              <p>{service.description}</p>
              <div className="evo-hero-actions">
                <EvoButton href="/contact/" variant="lime">Discuss this service</EvoButton>
                <TextLink href="#what-we-cover" light>Explore the scope</TextLink>
              </div>
            </div>
            <div className="evo-hub-hero-image">
              <SmartImage src={service.image} alt={service.imageAlt} priority sizes="(max-width: 850px) 100vw, 48vw" />
              <span>TECHNOLOGY / EVO</span>
            </div>
          </div>
          <nav className="evo-tech-detail-nav" aria-label="On this page">
            <a href="#our-promise"><span>01</span>Our promise<ArrowIcon /></a>
            <a href="#what-we-cover"><span>02</span>What it covers<ArrowIcon /></a>
            <a href="#how-we-work"><span>03</span>How we work<ArrowIcon /></a>
            <a href="#outcomes"><span>04</span>Outcomes<ArrowIcon /></a>
            <a href="#faqs"><span>05</span>FAQs<ArrowIcon /></a>
          </nav>
        </div>
      </section>

      <section className="evo-section evo-hub-promise" id="our-promise">
        <div className="evo-shell evo-hub-intro-grid">
          <Reveal><Eyebrow>Our promise</Eyebrow><h2>Start with the work, not the tool.</h2></Reveal>
          <Reveal className="evo-hub-intro-copy"><p>{service.promise}</p></Reveal>
        </div>
      </section>

      <section className="evo-section evo-hub-why">
        <div className="evo-shell evo-hub-intro-grid">
          <Reveal><Eyebrow>Why it matters</Eyebrow><h2>Make technology useful to the people doing the work.</h2></Reveal>
          <Reveal className="evo-hub-intro-copy"><p>{service.whyItMatters}</p></Reveal>
        </div>
      </section>

      <section className="evo-section evo-hub-scope" id="what-we-cover">
        <div className="evo-shell">
          <Reveal>
            <SectionHeading
              eyebrow="What the work covers"
              title="The right components for your brief."
              copy="We confirm priorities and responsibilities before work begins. Each capability below can be scoped as part of a connected engagement."
            />
          </Reveal>
          <div className="evo-hub-scope-grid">
            {service.workCovers.map((item, index) => (
              <Reveal key={item.title}>
                <article id={capabilityId(item.title)}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="evo-section evo-hub-process" id="how-we-work">
        <div className="evo-shell">
          <Reveal>
            <SectionHeading
              eyebrow="How we work"
              title="Four clear phases. One accountable team."
              copy="You see what is being decided, what is being delivered and what needs approval at each stage."
              light
            />
          </Reveal>
          <ProcessSteps steps={service.process} />
        </div>
      </section>

      <section className="evo-section evo-hub-receive">
        <div className="evo-shell evo-hub-receive-grid">
          <Reveal>
            <Eyebrow>What you receive</Eyebrow>
            <h2>Useful outputs, ready for the next step.</h2>
            <p>Deliverables are confirmed against your scope, team and intended use before the engagement starts.</p>
          </Reveal>
          <ul>{service.deliverables.map((item, index) => <li key={item}><span>{String(index + 1).padStart(2, "0")}</span>{item}</li>)}</ul>
        </div>
      </section>

      <section className="evo-section evo-tech-outcomes" id="outcomes">
        <div className="evo-shell">
          <Reveal>
            <SectionHeading
              eyebrow="What outcomes to expect"
              title="Progress your team can understand."
              copy="We define a useful result for the brief, then make the decisions, handoffs and next steps clear."
            />
          </Reveal>
          <div className="evo-tech-outcomes-grid">
            {service.outcomes.map((item, index) => (
              <Reveal className="evo-tech-outcome" key={item.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div><h3>{item.title}</h3><p>{item.copy}</p></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="evo-section evo-hub-measure">
        <div className="evo-shell evo-hub-measure-grid">
          <Reveal><div><Eyebrow>How we measure</Eyebrow><h2>Agree the signal before judging the result.</h2></div></Reveal>
          <Reveal>
            <p>{service.measurement}</p>
            <span>Measures depend on scope, starting data, access and external factors. We report limitations alongside the findings.</span>
          </Reveal>
        </div>
      </section>

      <section className="evo-section evo-hub-additional">
        <div className="evo-shell evo-hub-additional-grid">
          <Reveal>
            <Eyebrow>Important considerations</Eyebrow>
            <h2>{service.considerations.title}</h2>
            <p>{service.considerations.copy}</p>
          </Reveal>
          <ul>{service.considerations.points.map((point) => <li key={point}><span>+</span>{point}</li>)}</ul>
        </div>
      </section>

      <section className="evo-section evo-hub-related">
        <div className="evo-shell">
          <Reveal>
            <SectionHeading
              eyebrow="Related services"
              title="Bring in the right connected expertise."
              copy="Connect this work to the other disciplines that support your customer journey."
            />
          </Reveal>
          <div className="evo-hub-related-grid">
            {related.map((item) => (
              <Link href={`/technology-services/${item.slug}/`} key={item.slug}>
                <span>CONNECTED TECHNOLOGY</span>
                <h3>{item.name}</h3>
                <p>{item.summary}</p>
                <i>Explore service <ArrowIcon /></i>
              </Link>
            ))}
            {service.serviceLinks.map((item) => (
              <Link href={item.href} key={item.href}>
                <span>CONNECTED SERVICE</span>
                <h3>{item.title}</h3>
                <p>Explore a related Evo service and connect the right expertise to your brief.</p>
                <i>Explore service <ArrowIcon /></i>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="evo-section evo-hub-faq" id="faqs">
        <div className="evo-shell">
          <Reveal>
            <SectionHeading
              eyebrow="Frequently asked questions"
              title={`Questions about ${service.name}.`}
              copy="Clear answers about scope, expectations and the way the work is delivered."
            />
            <FaqList items={service.faqs} />
          </Reveal>
        </div>
      </section>

      <FinalCta
        title={service.headline}
        copy={`Tell us what you want ${service.name} to help you achieve. We will discuss the context, priorities and a practical next step.`}
        label="Request a consultation"
      />
    </main>
  );
}
