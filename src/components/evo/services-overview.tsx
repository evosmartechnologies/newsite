import Link from "next/link";
import { ProcessSteps } from "./cards";
import { marketingCategoryGroups } from "./marketing-category-data";
import { serviceHubList } from "./service-hub-data";
import { ArrowIcon, EvoButton, Eyebrow, FaqList, FinalCta, SectionHeading } from "./ui";

const orbitLabels = ["Brand", "Production", "Talent", "Paid", "SEO", "Social", "PR", "AI"];

const process = [
  { title: "Discover", copy: "We understand the business, customer, market and outcome before recommending a service mix." },
  { title: "Strategize", copy: "We agree priorities, deliverables, decision owners, timing and measures around the actual brief." },
  { title: "Execute", copy: "The right specialists deliver the approved work through clear milestones and useful reviews." },
  { title: "Optimize", copy: "We review available evidence, capture what was learned and identify a practical next step." },
];

const faqs = [
  { question: "Can I start with one service?", answer: "Yes. Each service can be scoped as a focused engagement. If the brief needs connected expertise, we will explain the dependencies and agree the wider scope with you." },
  { question: "Do the service pages describe fixed packages?", answer: "No. They outline the work Evo can support. Deliverables, timeline, responsibilities and fees are defined in a proposal after we understand your requirements." },
  { question: "Can Evo support brands across the UAE and GCC?", answer: "We can scope work for the markets and audiences that matter to your business. Language, local context, platforms and any market-specific requirements are confirmed during discovery." },
];

export default function ServicesOverview() {
  return (
    <main id="main" className="evo-page evo-services-page">
      <section className="evo-services-hero evo-services-hero-premium">
        <div className="evo-shell">
          <div className="evo-services-hero-grid">
            <div className="evo-services-hero-copy">
              <Eyebrow light>Services & expertise / Dubai, UAE</Eyebrow>
              <h1>Big ambitions.<br /><span>Connected expertise.</span></h1>
              <p>Bring the right specialists around your next move. From strategy and production to performance, publishing and AI workflows, our services work better together.</p>
              <div className="evo-services-hero-actions">
                <EvoButton href="#marketing-categories" variant="lime">Explore our services</EvoButton>
                <Link href="/contact/" className="evo-services-hero-contact">Tell us what you’re planning <ArrowIcon /></Link>
              </div>
            </div>
            <div className="evo-services-hero-art" aria-hidden="true">
              <div className="evo-services-art-grid" />
              <div className="evo-services-art-orbit evo-services-art-orbit-outer" />
              <div className="evo-services-art-orbit evo-services-art-orbit-inner" />
              <div className="evo-services-art-core"><span>EVO</span><i>STRATEGY / CREATIVE / TECHNOLOGY</i></div>
              {orbitLabels.map((label, index) => (
                <span key={label} className={`evo-services-art-label is-${index + 1}`}>{label}</span>
              ))}
              <div className="evo-services-art-caption"><i /> ONE TEAM / EIGHT SERVICES</div>
            </div>
          </div>
          <div className="evo-services-hero-stats">
            <div><strong>08</strong><span>focused services</span></div>
            <div><strong>04</strong><span>clear delivery phases</span></div>
            <div><strong>01</strong><span>team around your goals</span></div>
          </div>
        </div>
      </section>

      <section className="evo-section evo-marketing-category-index" id="marketing-categories">
        <div className="evo-shell">
          <SectionHeading
            eyebrow="Marketing services / nine discovery groupings"
            title="Find the capability that fits your next move."
            copy="Explore the approved capabilities across Evo’s existing services. Every card opens its original service page and capability."
          />
          <nav className="evo-marketing-category-index-grid" aria-label="Explore marketing service categories">
            {marketingCategoryGroups.map((category, index) => (
              <Link href={category.href} key={category.id}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{category.title}</strong>
                <ArrowIcon />
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <section className="evo-section evo-service-index" id="service-index">
        <div className="evo-shell">
          <SectionHeading eyebrow="Explore our expertise" title="Find the right team for the work ahead." copy="Eight connected services. Start with one clear need or bring us the broader business challenge." />
          <div className="evo-service-category-grid">
            {serviceHubList.map((service, index) => (
              <article className="evo-service-category-card" key={service.slug} style={{ animationDelay: `${index * 65}ms` }}>
                <div className="evo-service-category-topline">
                  <span>{String(index + 1).padStart(2, "0")} / {String(service.workCovers.length).padStart(2, "0")} CAPABILITIES</span>
                  <Link href={`/services/${service.slug}/`} aria-label={`Explore ${service.name}`}><ArrowIcon /></Link>
                </div>
                <h2><Link href={`/services/${service.slug}/`}>{service.name}</Link></h2>
                <p>{service.summary}</p>
                <ul>
                  {service.workCovers.slice(0, 3).map((capability) => (
                    <li key={capability.title}><span>{capability.title}</span><i aria-hidden="true">+</i></li>
                  ))}
                </ul>
                <Link href={`/services/${service.slug}/`} className="evo-service-category-overview">Explore this service <ArrowIcon /></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="evo-section evo-hub-overview-process">
        <div className="evo-shell">
          <SectionHeading eyebrow="One connected process" title="A clear path from ambition to action." copy="Whichever service you choose, responsibilities and decisions stay visible from the first conversation through delivery." light />
          <ProcessSteps steps={process} />
        </div>
      </section>

      <section className="evo-section evo-hub-overview-industries">
        <div className="evo-shell">
          <SectionHeading eyebrow="Context matters" title="Built around your market and customer." copy="We adapt the work to your sector, decision-making process and operating reality rather than applying a preset playbook." />
          <div className="evo-sector-grid">
            {[
              { title: "Retail & commerce", copy: "Clear product stories, useful discovery and customer journeys." },
              { title: "Hospitality & lifestyle", copy: "Distinctive brand expression and relevant guest communication." },
              { title: "Real estate", copy: "Credible propositions, campaign production and enquiry follow-up." },
              { title: "Technology & B2B", copy: "Complex offers translated into understandable messages and workflows." },
            ].map((sector, index) => (
              <article key={sector.title}><span>0{index + 1}</span><h3>{sector.title}</h3><p>{sector.copy}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section className="evo-section evo-hub-overview-faq">
        <div className="evo-shell">
          <SectionHeading eyebrow="Starting well" title="Choose the outcome. We’ll shape the scope." copy="Answers to common questions about engaging the Evo services team." />
          <FaqList items={faqs} />
        </div>
      </section>

      <FinalCta title="Not sure which service comes first? Start with the goal." copy="Tell us what needs to change in your business. We’ll help identify the clearest starting point and the right expertise." label="Talk through your brief" />
    </main>
  );
}
