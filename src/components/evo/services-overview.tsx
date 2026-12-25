import Link from "next/link";
import { serviceList } from "./service-data";
import { ProcessSteps } from "./cards";
import { ArrowIcon, EvoButton, Eyebrow, FaqList, FinalCta, Reveal, SectionHeading, SmartImage } from "./ui";

const faqs = [
  { question: "Which service should we start with?", answer: "Start with the business outcome, not a predetermined deliverable. If the challenge is differentiation, begin with brand strategy; if the journey is broken, begin with UX; if discovery is the issue, begin with search. We can help identify the highest-value starting point in an initial conversation." },
  { question: "Can Evo manage a complete brand launch?", answer: "Yes. We can connect positioning, identity, website, launch content, photography and campaign activation in one roadmap. Scope and timing are phased so strategic decisions happen before dependent production work." },
  { question: "Do you offer ongoing support after a project?", answer: "Yes. Ongoing support can include content, SEO, paid campaigns, website optimisation and production. We agree the operating rhythm, priorities and measures before moving into a retained programme." },
];

export default function ServicesOverview() {
  return (
    <main id="main" className="evo-page evo-services-page">
      <section className="evo-services-hero"><div className="evo-shell">
        <div className="evo-services-hero-grid"><div><Eyebrow>Services & expertise</Eyebrow><h1>One partner.<br /><span>Every discipline</span><br />your next move needs.</h1></div><div><p>Evo Smart Technologies connects strategy, creative work and digital delivery. Choose a focused service or bring us a broader business challenge that needs several disciplines working together.</p><EvoButton href="#service-index" variant="dark">Find your expertise</EvoButton></div></div>
        <div className="evo-services-hero-visual">
          <div className="evo-services-hero-photo"><SmartImage src="/images/studio/studio.webp" alt="Creative team environment for connected digital expertise" priority sizes="(max-width: 800px) 100vw, 58vw" /><span>CONNECTED THINKING / DUBAI</span></div>
          <div className="evo-services-hero-small"><SmartImage src="/images/studio/service-brand.webp" alt="Digital brand content creation tools" priority sizes="(max-width: 800px) 50vw, 22vw" /></div>
          <div className="evo-services-hero-card"><span>07</span><p>Specialist services.<br />One shared standard.</p><div>Strategy<br />Creative<br />Technology<br />Growth</div></div>
        </div>
      </div></section>

      <section className="evo-section evo-service-index" id="service-index"><div className="evo-shell">
        <SectionHeading eyebrow="Explore the team" title="Specialist when you need it. Connected when it counts." copy="Every service has its own craft and process. All of them share Evo’s commitment to clarity, quality and commercial usefulness." />
        <div className="evo-service-index-list">{serviceList.map((service, index) => <Link href={`/services/${service.slug}/`} key={service.slug} className={`is-${service.accent}`}><span>{String(index + 1).padStart(2, "0")}</span><div><h2>{service.shortName}</h2><p>{service.menuLabel}</p></div><div className="evo-service-index-image"><SmartImage src={service.image} alt="" sizes="180px" /></div><i><ArrowIcon /></i></Link>)}</div>
      </div></section>

      <section className="evo-section evo-engagements"><div className="evo-shell"><SectionHeading eyebrow="Ways to work together" title="The right shape for the challenge." copy="No preset packages or unnecessary layers. We build the engagement around the outcome, your internal capability and the pace you need." /><div className="evo-engagement-grid">
        <Reveal><article><span>01 / FOCUSED PROJECT</span><h3>Solve one important thing well.</h3><p>A defined brand, website, campaign or production scope with clear deliverables, milestones and a focused team.</p><ul><li>New identity or rebrand</li><li>Website design and build</li><li>Campaign or content production</li></ul><EvoButton href="/contact/" variant="outline">Discuss a project</EvoButton></article></Reveal>
        <Reveal><article><span>02 / CONNECTED LAUNCH</span><h3>Bring the whole picture together.</h3><p>Several Evo disciplines working from one strategy and launch roadmap, ideal for new ventures and meaningful transformation.</p><ul><li>Strategy and identity</li><li>Digital experience and content</li><li>Launch campaign and activation</li></ul><EvoButton href="/contact/" variant="outline">Plan a launch</EvoButton></article></Reveal>
        <Reveal><article><span>03 / ONGOING GROWTH</span><h3>Keep learning. Keep moving.</h3><p>A flexible monthly rhythm for brands that need consistent creative, acquisition and optimisation rather than isolated bursts.</p><ul><li>SEO and paid media</li><li>Editorial and social content</li><li>Website and campaign optimisation</li></ul><EvoButton href="/contact/" variant="outline">Build a growth plan</EvoButton></article></Reveal>
      </div></div></section>

      <section className="evo-section evo-services-process"><div className="evo-shell"><SectionHeading eyebrow="One connected process" title="A clear path from ambition to action." copy="Whatever the scope, you get visible decisions, a shared roadmap and a team that stays accountable through delivery." light /><ProcessSteps steps={[{ title: "Discover", copy: "We understand your business, audience, current challenges and the outcome that matters most." }, { title: "Assemble", copy: "We shape the right mix of specialists, scope, deliverables and practical phases." }, { title: "Deliver", copy: "Work moves through a transparent rhythm of creation, review, refinement and quality assurance." }, { title: "Advance", copy: "We launch, learn and help you turn the first outcome into lasting momentum." }]} /></div></section>

      <section className="evo-section evo-services-industries"><div className="evo-shell"><SectionHeading eyebrow="Context matters" title="Built around your world, not our template." copy="We adapt the strategy, language and channel mix to the realities of your sector, audience and business model." /><div className="evo-sector-grid">{[{ title: "Retail & commerce", copy: "Connected discovery, product storytelling and conversion journeys." }, { title: "Hospitality & lifestyle", copy: "Distinctive brands, useful content and experiences people want to share." }, { title: "Real estate", copy: "Clear proposition development, digital journeys and demand generation." }, { title: "Technology & SaaS", copy: "Complex offers translated into focused stories and intuitive experiences." }, { title: "Education", copy: "Accessible information, stronger engagement and confident enquiry paths." }, { title: "Professional services", copy: "Credible positioning, thought leadership and sustainable organic visibility." }].map((sector, index) => <article key={sector.title}><span>0{index + 1}</span><h3>{sector.title}</h3><p>{sector.copy}</p></article>)}</div><div className="evo-section-link"><EvoButton href="/industries/" variant="outline">Explore industry perspectives</EvoButton></div></div></section>

      <section className="evo-section evo-services-promise"><div className="evo-shell evo-services-promise-grid"><Reveal className="evo-services-promise-image"><SmartImage src="/images/studio/process-launch.webp" alt="Creative team preparing a thoughtful project launch" sizes="(max-width: 800px) 100vw, 50vw" /><span>THE WORK IS ONLY HALF THE RELATIONSHIP</span></Reveal><Reveal className="evo-services-promise-copy"><Eyebrow>What stays constant</Eyebrow><h2>A better agency experience, by design.</h2><p>Expertise matters. So does how it feels to work together. Our operating principles keep the process direct, transparent and focused on the right outcome.</p>{[{ title: "Senior thinking stays visible", copy: "The strategic thread is not lost between the pitch and delivery." }, { title: "Feedback has a purpose", copy: "Reviews happen at useful moments, with clear context and decisions." }, { title: "Reporting tells the truth", copy: "We explain what happened, what we learned and what we recommend next." }].map((item, index) => <article key={item.title}><span>0{index + 1}</span><div><h3>{item.title}</h3><p>{item.copy}</p></div></article>)}</Reveal></div></section>

      <section className="evo-section evo-faq-section"><div className="evo-shell"><SectionHeading eyebrow="Starting well" title="Choose the outcome. We’ll shape the team." copy="A few answers about scope, timing and building the right Evo engagement." /><FaqList items={faqs} /></div></section>
      <FinalCta title="Not sure which service comes first? Start with the goal." copy="Tell us what needs to change in your business. We’ll help identify the smartest starting point and the right mix of expertise." label="Talk through your brief" />
    </main>
  );
}
