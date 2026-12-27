import Link from "next/link";
import portfolioData from "@/components/studio/portfolio-data.json";
import { EvoButton, Eyebrow, FaqList, FinalCta, Reveal, SectionHeading, SmartImage } from "./ui";
import { getServiceCategory, type SubService } from "./service-tree-data";

type SubServicePageData = SubService & { categorySlug: string; categoryName: string };

function getWorkSlug(href: string) {
  return href.match(/([^/]+)\.html$/)?.[1];
}

export default function SubServicePage({ service }: { service: SubServicePageData }) {
  const category = getServiceCategory(service.categorySlug);
  if (!category) throw new Error(`Unknown service category: ${service.categorySlug}`);

  const project = portfolioData.find((item) => getWorkSlug(item.href) === service.workSlug);
  if (!project) throw new Error(`Unknown portfolio project: ${service.workSlug}`);

  const projectSlug = getWorkSlug(project.href);
  if (!projectSlug) throw new Error(`Portfolio project has no route: ${project.href}`);

  const faqs = [
    {
      question: `What is included in ${service.name.toLowerCase()}?`,
      answer: `${service.solution} The scope can include ${service.deliverables.slice(0, 3).join(", ").toLowerCase()}, with the remaining deliverables agreed to fit your brief.`,
    },
    {
      question: `How much do ${service.name.toLowerCase()} services cost in Dubai?`,
      answer: `Pricing depends on the requirements, number of deliverables, production or integration needs and review process. We learn about your goals first, then provide a tailored scope and estimate before work begins.`,
    },
    {
      question: `How long does a ${service.name.toLowerCase()} project take?`,
      answer: `Timing depends on the agreed scope, access to information or assets, approvals and any third-party requirements. We set realistic milestones and review points after understanding your project rather than promising a fixed turnaround before discovery.`,
    },
    {
      question: `Can ${service.name.toLowerCase()} help with ${service.industries[0].toLowerCase()}?`,
      answer: `It can be shaped for ${service.industries.map((industry) => industry.toLowerCase()).join(", ")}. ${service.solution} We confirm the audience, constraints and success measures with your team before recommending a scope.`,
    },
  ];

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: service.name,
        serviceType: service.keyword,
        description: service.solution,
        provider: { "@type": "Organization", name: "Evo Smart Technologies", url: "https://www.evosmartech.com/" },
        areaServed: ["Dubai", "United Arab Emirates"],
        url: `https://www.evosmartech.com/services/${service.categorySlug}/${service.slug}/`,
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
    ],
  };

  return (
    <main id="main" className="evo-page evo-subservice-page">
      <section className="evo-subservice-hero">
        <div className="evo-shell">
          <nav className="evo-breadcrumbs" aria-label="Breadcrumb">
            <Link href="/services/">Services</Link><span>/</span>
            <Link href={`/services/${category.slug}/`}>{category.name}</Link><span>/</span>
            <span>{service.name}</span>
          </nav>
          <div className="evo-subservice-hero-grid">
            <div className="evo-subservice-hero-copy">
              <Eyebrow light>{category.name} / Specialist service</Eyebrow>
              <h1>{service.name}<br /><span>in Dubai &amp; UAE.</span></h1>
              <p>{service.promise} {service.solution}</p>
              <div className="evo-hero-actions">
                <EvoButton href="/contact/" variant="lime">Discuss your brief</EvoButton>
                <Link className="evo-text-link is-light" href="#deliverables">Explore deliverables</Link>
              </div>
            </div>
            <div className="evo-subservice-hero-media">
              <SmartImage src={project.back || project.front} alt={`${project.title} case study visual for ${service.name}`} priority sizes="(max-width: 800px) 100vw, 48vw" />
              <div><span>FOCUS / {category.name.toUpperCase()}</span><strong>{service.name}</strong></div>
            </div>
          </div>
          <div className="evo-subservice-hero-meta">
            <span>Built around your audience</span><span>Scoped to your goals</span><span>Delivered with a clear plan</span>
          </div>
        </div>
      </section>

      <section className="evo-section evo-subservice-problem">
        <div className="evo-shell evo-subservice-two-col">
          <Reveal><Eyebrow>The challenge</Eyebrow><h2>When {service.name.toLowerCase()} is unclear, every next step takes more effort.</h2><p>{service.challenge}</p></Reveal>
          <Reveal className="evo-subservice-answer">
            <span>OUR APPROACH</span><h3>Make the important decisions clear first.</h3><p>{service.solution}</p>
            <ul>{service.features.slice(0, 3).map((feature) => <li key={feature}><i>✓</i>{feature}</li>)}</ul>
          </Reveal>
        </div>
      </section>

      <section className="evo-section evo-subservice-deliverables" id="deliverables">
        <div className="evo-shell">
          <SectionHeading eyebrow="Scope & expertise" title={`What our ${service.name.toLowerCase()} service can include.`} copy={`A focused scope, agreed together around your brief. These ${service.keyword} deliverables give your team a clear view of the work, decisions and handover.`} />
          <div className="evo-subservice-deliverable-grid">
            {service.deliverables.map((item, index) => <Reveal key={item}><article><span>{String(index + 1).padStart(2, "0")}</span><h3>{item}</h3><p>{service.features[index % service.features.length]}.</p></article></Reveal>)}
          </div>
        </div>
      </section>

      <section className="evo-section evo-subservice-process">
        <div className="evo-shell">
          <SectionHeading eyebrow="Our process" title={`A clear ${service.name.toLowerCase()} workflow, from brief to handover.`} copy={`The exact tasks vary by project; these shared stages keep ${service.name.toLowerCase()} decisions, reviews and responsibilities visible.`} light />
          <div className="evo-subservice-process-grid">
            {category.process.map((step, index) => <article key={step.title}><span>{String(index + 1).padStart(2, "0")} / {service.name.toUpperCase()}</span><h3>{step.title}</h3><p>{step.copy}</p></article>)}
          </div>
        </div>
      </section>

      <section className="evo-section evo-subservice-industries">
        <div className="evo-shell evo-subservice-industry-layout">
          <div><Eyebrow>Industry context</Eyebrow><h2>Built for the way your sector works.</h2><p>{service.name} is shaped around your customers, operational realities and the context in which your offer is compared.</p></div>
          <div className="evo-subservice-industry-grid">
            {service.industries.map((industry, index) => <article key={industry}><span>0{index + 1}</span><h3>{industry}</h3><p>We adapt the brief, language and delivery to the needs of {industry.toLowerCase()} audiences.</p></article>)}
          </div>
        </div>
      </section>

      <section className="evo-section evo-subservice-work">
        <div className="evo-shell">
          <SectionHeading eyebrow="Relevant portfolio" title="Good work starts with understanding the brief." copy="Explore a selected Evo project. Each business and result has its own context; we use the conversation to understand what is relevant to your goals." />
          <Reveal className="evo-subservice-work-card">
            <Link href={`/tek-case/${projectSlug}/`} className="evo-subservice-work-image" aria-label={`View the ${project.title} case study`}>
              <SmartImage src={project.front} alt={`${project.title} project portfolio`} sizes="(max-width: 800px) 100vw, 55vw" />
              <span>VIEW PROJECT ↗</span>
            </Link>
            <div><span>SELECTED EVO PROJECT</span><h3>{project.title}</h3><p>{project.description}</p><Link href={`/tek-case/${projectSlug}/`}>Explore the case study <i>↗</i></Link></div>
          </Reveal>
        </div>
      </section>

      <section className="evo-section evo-subservice-why">
        <div className="evo-shell">
          <SectionHeading eyebrow="Why Evo Smart Technologies" title="Specialist delivery, connected to the bigger picture." copy="Work directly with a Dubai-based team that connects creative thinking, digital delivery and the commercial context around your brief." />
          <div className="evo-subservice-why-grid">
            {[
              { title: "Clarity before activity", copy: "We begin with your audience and the outcome you want, then agree what is and is not included." },
              { title: "Connected expertise", copy: `Bring ${service.name.toLowerCase()} together with ${category.name.toLowerCase()} and the other disciplines your project genuinely needs.` },
              { title: "Visible decisions", copy: "Clear milestones, useful review points and an accountable handover help your team understand what happens next." },
            ].map((item, index) => <article key={item.title}><span>0{index + 1}</span><h3>{item.title}</h3><p>{item.copy}</p></article>)}
          </div>
        </div>
      </section>

      <section className="evo-section evo-faq-section">
        <div className="evo-shell"><SectionHeading eyebrow="Service FAQs" title={`Questions about ${service.name.toLowerCase()}.`} copy={`Straightforward answers about ${service.keyword}, project scope and working with Evo in Dubai and the UAE.`} /><FaqList items={faqs} /></div>
      </section>

      <section className="evo-section evo-subservice-related">
        <div className="evo-shell">
          <SectionHeading eyebrow="Explore related expertise" title={`More from ${category.name.toLowerCase()}.`} copy="Connect this specialist service with other skills in the same discipline." />
          <div className="evo-subservice-related-grid">
            {category.services.filter((item) => item.slug !== service.slug).map((item) => <Link key={item.slug} href={`/services/${category.slug}/${item.slug}/`}><span>{category.name}</span><h3>{item.name}</h3><i>Explore service ↗</i></Link>)}
          </div>
        </div>
      </section>

      <FinalCta title={`Let’s talk about ${service.name.toLowerCase()}.`} copy={`Tell us what you want to achieve with ${service.keyword}. We’ll help shape a clear scope, relevant deliverables and a practical next step.`} label="Request a consultation" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
    </main>
  );
}
