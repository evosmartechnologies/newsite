import Link from "next/link";
import type { ServiceContent } from "./service-data";
import { servicePages } from "./service-data";
import { ProcessSteps, RelatedServices } from "./cards";
import ServicePortfolio from "./service-portfolio";
import ServiceFeatureVisual from "./service-visuals";
import { getServiceCategory } from "./service-tree-data";
import { EvoButton, Eyebrow, FaqList, FinalCta, Reveal, SectionHeading, SmartImage, TextLink } from "./ui";

const workLinks: Partial<Record<ServiceContent["slug"], string>> = {
  "brand-strategy-identity": "/works/daybreak-coffee/",
  "web-design-development": "/works/everyday-market/",
  "seo-digital-marketing": "/works/move-studio/",
  "content-marketing": "/works/daybreak-coffee/",
  "photography-video-production": "/works/daybreak-coffee/",
};

export default function ServicePage({ service }: { service: ServiceContent }) {
  const related = service.related.map((slug) => servicePages[slug]);
  const category = getServiceCategory(service.slug);
  return (
    <main id="main" className={`evo-page evo-service-page evo-accent-${service.accent} evo-service-${service.slug}`}>
      <section className="evo-service-hero">
        <div className="evo-shell">
          <div className="evo-breadcrumbs"><Link href="/services/">Services</Link><span>/</span><span>{service.shortName}</span></div>
          <div className="evo-service-hero-grid">
            <div className="evo-service-hero-copy">
              <Eyebrow light>{service.eyebrow}</Eyebrow>
              <h1>{service.title}</h1>
              <p>{service.description}</p>
              <div className="evo-hero-actions"><EvoButton href="/contact/" variant="lime">Discuss your project</EvoButton><TextLink href="#expertise" light>Explore our expertise</TextLink></div>
            </div>
            <div className="evo-service-hero-media">
              <SmartImage src={service.image} alt={service.imageAlt} priority sizes="(max-width: 850px) 100vw, 45vw" />
              <div className="evo-service-hero-note"><span>EVO / {service.slug === "brand-strategy-identity" ? "01" : String(Object.keys(servicePages).indexOf(service.slug) + 1).padStart(2, "0")}</span><p>{service.heroNote}</p></div>
            </div>
          </div>
          <div className="evo-service-metrics">{service.metrics.map((metric) => <div key={metric.label}><strong>{metric.value}</strong><span>{metric.label}</span></div>)}</div>
        </div>
      </section>

      <section className="evo-section evo-service-intro"><div className="evo-shell evo-service-intro-grid">
        <Reveal><Eyebrow>Why it matters</Eyebrow><h2>{service.introTitle}</h2></Reveal>
        <Reveal className="evo-service-intro-copy"><p>{service.introCopy}</p><ul>{service.introPoints.map((point) => <li key={point}><span>✓</span>{point}</li>)}</ul></Reveal>
      </div></section>

      {category && <section className="evo-section evo-subservice-index"><div className="evo-shell">
        <SectionHeading eyebrow="Specialist services" title={`Explore ${category.name.toLowerCase()}.`} copy="Choose a focused service, or connect several disciplines around one clear brief." />
        <div className="evo-subservice-index-grid">{category.services.map((item, index) => <Link href={`/services/${category.slug}/${item.slug}/`} key={item.slug}><span>0{index + 1} / {category.name}</span><h3>{item.name}</h3><p>{item.promise}</p><i>Explore service ↗</i></Link>)}</div>
      </div></section>}

      <section className="evo-section evo-capabilities" id="expertise"><div className="evo-shell">
        <SectionHeading eyebrow="What we do" title={service.capabilitiesTitle} copy={service.capabilitiesCopy} />
        <div className="evo-capability-grid">{service.capabilities.map((capability, index) => <Reveal key={capability.title}><article><span>{String(index + 1).padStart(2, "0")}</span><h3>{capability.title}</h3><p>{capability.copy}</p><i aria-hidden="true">↗</i></article></Reveal>)}</div>
      </div></section>

      <section className="evo-section evo-service-feature"><div className="evo-shell evo-service-feature-grid">
        <Reveal className="evo-service-feature-visual"><ServiceFeatureVisual service={service} /></Reveal>
        <Reveal className="evo-service-feature-copy"><Eyebrow>{service.featureEyebrow}</Eyebrow><h2>{service.featureTitle}</h2><p>{service.featureCopy}</p><div>{service.featureItems.map((item, index) => <article key={item.title}><span>0{index + 1}</span><div><h3>{item.title}</h3><p>{item.copy}</p></div></article>)}</div></Reveal>
      </div></section>

      <section className="evo-section evo-service-process"><div className="evo-shell"><SectionHeading eyebrow="How we work" title={service.processTitle} copy="Clear responsibilities, visible progress and structured feedback keep the work moving without losing the thinking." light /><ProcessSteps steps={service.process} /></div></section>

      <section className="evo-section evo-service-showcase"><div className="evo-shell">
        <SectionHeading eyebrow={service.showcase.label} title="See the thinking in context." copy="An illustrative Evo concept showing how this discipline can become a coherent, real-world experience." />
        <Reveal className="evo-showcase-card"><div className="evo-showcase-media"><SmartImage src={service.showcase.image} alt={service.showcase.imageAlt} /></div><div className="evo-showcase-copy"><span>EVO CONCEPT</span><h3>{service.showcase.title}</h3><p>{service.showcase.copy}</p><div className="evo-showcase-tags">{service.showcase.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><blockquote>{service.showcase.outcome}</blockquote><TextLink href={workLinks[service.slug] || "/works/"}>Explore selected work</TextLink></div></Reveal>
      </div></section>

      {category && <section className="evo-section evo-service-industries"><div className="evo-shell">
        <SectionHeading eyebrow="Industries we serve" title="Different sectors. The same attention to context." copy={`We shape ${service.shortName.toLowerCase()} around the audience, decision-making process and operating realities of your market.`} />
        <div className="evo-service-industry-grid">{category.industries.map((industry, index) => <article key={industry}><span>0{index + 1}</span><h3>{industry}</h3><p>Relevant expertise adapted to the needs of {industry.toLowerCase()} teams and customers.</p></article>)}</div>
      </div></section>}

      <section className="evo-section evo-service-why"><div className="evo-shell">
        <SectionHeading eyebrow="Why Evo Smart Technologies" title="Connected thinking. Specialist craft. Clear delivery." copy={`We bring strategy, creative work and digital delivery together around the real requirements of ${service.shortName.toLowerCase()}—with a senior team, visible decisions and a scope agreed before work begins.`} />
        <div className="evo-service-why-grid">{[{ title: "Work from the real brief", copy: "We begin with your audience and business context rather than a preset package." }, { title: "Keep decisions visible", copy: "Clear milestones and useful reviews keep the work understandable and collaborative." }, { title: "Plan for the next step", copy: "A considered handover helps your team apply the work and decide what to improve next." }].map((item, index) => <article key={item.title}><span>0{index + 1}</span><h3>{item.title}</h3><p>{item.copy}</p></article>)}</div>
      </div></section>

      <ServicePortfolio categorySlug={service.slug} />

      <section className="evo-section evo-faq-section"><div className="evo-shell"><SectionHeading eyebrow="Service FAQs" title={`Questions about ${service.shortName}.`} copy={`Clear answers about ${service.shortName.toLowerCase()}, project scope and how Evo can help.`} /><FaqList items={service.faqs} /></div></section>

      <section className="evo-section evo-related"><div className="evo-shell"><SectionHeading eyebrow="Connected expertise" title="Better together." copy="Bring in another Evo discipline when your next move needs a wider team." /><RelatedServices services={related} /></div></section>
      <FinalCta title={service.ctaTitle} copy={`Tell us what you need from ${service.shortName.toLowerCase()}. We’ll help shape a focused scope, the right team and a clear next step.`} />
    </main>
  );
}
