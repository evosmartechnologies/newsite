import Link from "next/link";
import { ProcessSteps } from "./cards";
import { ArrowIcon, EvoButton, Eyebrow, FaqList, FinalCta, Reveal, SectionHeading, SmartImage } from "./ui";
import { serviceHubPages, type ServiceHubContent } from "./service-hub-data";

const capabilityId = (title: string) =>
  `capability-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;

export default function ServiceHubDetail({ service }: { service: ServiceHubContent }) {
  const related = service.related.map((slug) => serviceHubPages[slug]);

  return (
    <main id="main" className={`evo-page evo-hub-detail evo-accent-${service.accent}`}>
      <section className="evo-hub-hero">
        <div className="evo-shell">
          <div className="evo-breadcrumbs"><Link href="/services/">Services</Link><span>/</span><span>{service.name}</span></div>
          <div className="evo-hub-hero-grid">
            <div className="evo-hub-hero-copy">
              <Eyebrow light>Dubai, UAE / {service.name}</Eyebrow>
              <h1>{service.name}</h1>
              <p className="evo-hub-hero-headline">{service.headline}</p>
              <p>{service.description}</p>
              <div className="evo-hero-actions">
                <EvoButton href="/contact/" variant="lime">Discuss this service</EvoButton>
                <Link href="#what-we-cover" className="evo-hub-hero-link">Explore the scope <ArrowIcon /></Link>
              </div>
            </div>
            <div className="evo-hub-hero-image">
              <SmartImage src={service.image} alt={service.imageAlt} priority sizes="(max-width: 850px) 100vw, 48vw" />
              <span>{String(Object.keys(serviceHubPages).indexOf(service.slug) + 1).padStart(2, "0")} / EVO SERVICE</span>
            </div>
          </div>
        </div>
      </section>

      <section className="evo-section evo-hub-promise">
        <div className="evo-shell evo-hub-intro-grid">
          <Reveal><Eyebrow>Our promise</Eyebrow><h2>A clear brief. Work with a purpose.</h2></Reveal>
          <Reveal className="evo-hub-intro-copy"><p>{service.promise}</p></Reveal>
        </div>
      </section>

      <section className="evo-section evo-hub-why">
        <div className="evo-shell evo-hub-intro-grid">
          <Reveal><Eyebrow>Why it matters</Eyebrow><h2>Make better decisions before activity adds up.</h2></Reveal>
          <Reveal className="evo-hub-intro-copy"><p>{service.whyItMatters}</p></Reveal>
        </div>
      </section>

      <section className="evo-section evo-hub-scope" id="what-we-cover">
        <div className="evo-shell">
          <SectionHeading eyebrow="What the work covers" title="The right components for your brief." copy="We confirm priorities and responsibilities before work begins. Each capability below can be scoped as part of a connected engagement." />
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

      <section className="evo-section evo-hub-process">
        <div className="evo-shell">
          <SectionHeading eyebrow="How we work" title="Four clear phases. One accountable team." copy="You see what is being decided, what is being delivered and what needs approval at each stage." light />
          <ProcessSteps steps={service.process} />
        </div>
      </section>

      <section className="evo-section evo-hub-receive">
        <div className="evo-shell evo-hub-receive-grid">
          <div>
            <Eyebrow>What you receive</Eyebrow>
            <h2>Useful outputs, ready for the next step.</h2>
            <p>Deliverables are confirmed against your scope, team and intended use before the engagement starts.</p>
          </div>
          <ul>{service.deliverables.map((item, index) => <li key={item}><span>{String(index + 1).padStart(2, "0")}</span>{item}</li>)}</ul>
        </div>
      </section>

      <section className="evo-section evo-hub-measure">
        <div className="evo-shell evo-hub-measure-grid">
          <div><Eyebrow>How we measure</Eyebrow><h2>Agree the signal before judging the result.</h2></div>
          <div><p>{service.measurement}</p><span>Measures depend on scope, starting data, access and external factors. We report limitations alongside the findings.</span></div>
        </div>
      </section>

      {service.additional && (
        <section className="evo-section evo-hub-additional">
          <div className="evo-shell evo-hub-additional-grid">
            <div><Eyebrow>Important considerations</Eyebrow><h2>{service.additional.title}</h2><p>{service.additional.copy}</p></div>
            <ul>{service.additional.points.map((point) => <li key={point}><span>+</span>{point}</li>)}</ul>
          </div>
        </section>
      )}

      <section className="evo-section evo-hub-related">
        <div className="evo-shell">
          <SectionHeading eyebrow="Related services" title="Bring in the right connected expertise." copy="A wider brief can connect this work to the other disciplines that support your customer journey." />
          <div className="evo-hub-related-grid">
            {related.map((item) => (
              <Link href={`/services/${item.slug}/`} key={item.slug}>
                <span>CONNECTED SERVICE / {String(Object.keys(serviceHubPages).indexOf(item.slug) + 1).padStart(2, "0")}</span>
                <h3>{item.name}</h3>
                <p>{item.summary}</p>
                <i>Explore service <ArrowIcon /></i>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="evo-section evo-hub-faq">
        <div className="evo-shell">
          <SectionHeading eyebrow="Frequently asked questions" title={`Questions about ${service.name.toLowerCase()}.`} copy="Clear answers about scope, expectations and the way the work is delivered." />
          <FaqList items={service.faqs} />
        </div>
      </section>

      <FinalCta title={service.ctaTitle} copy={`Tell us what you want ${service.name.toLowerCase()} to help you achieve. We will discuss the context, priorities and a practical next step.`} label="Request a consultation" />
    </main>
  );
}
