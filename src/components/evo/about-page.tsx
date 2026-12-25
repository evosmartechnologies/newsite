import Link from "next/link";
import { ProcessSteps } from "./cards";
import { ArrowIcon, EvoButton, Eyebrow, FinalCta, Reveal, SectionHeading, SmartImage, TextLink } from "./ui";

const values = [
  { number: "01", title: "Curiosity before certainty", copy: "We ask the extra question, challenge the easy assumption and stay open to the answer we didn’t expect." },
  { number: "02", title: "Clarity is a creative act", copy: "Good thinking should make decisions easier. We turn complexity into language, plans and experiences people understand." },
  { number: "03", title: "Craft earns attention", copy: "The details are not the finishing touch; they are the experience. We care how every word, pixel and interaction feels." },
  { number: "04", title: "Outcomes over theatre", copy: "We choose usefulness over buzzwords and business value over empty showmanship. The work has to do something." },
];

export default function AboutPage() {
  return (
    <main id="main" className="evo-page evo-about-page">
      <section className="evo-about-hero"><div className="evo-shell">
        <div className="evo-about-hero-grid">
          <div><Eyebrow>About Evo Smart Technologies</Eyebrow><h1>Different disciplines.<br /><span>One shared direction.</span></h1></div>
          <div className="evo-about-hero-copy"><p>We’re a Dubai-based digital agency built around a simple belief: the best brand experiences happen when strategy, creativity, technology and growth stop working in silos.</p><EvoButton href="/contact/" variant="dark">Work with Evo</EvoButton></div>
        </div>
        <div className="evo-about-project-art" aria-label="Examples of digital products and platforms created by Evo">
          <div className="evo-about-project-art-head"><span>REAL WORK / DIFFERENT DISCIPLINES</span><span>DUBAI · WORKING EVERYWHERE</span></div>
          <div className="evo-about-project-art-stage">
            <article className="evo-about-project-window">
              <div className="evo-about-project-window-image"><SmartImage src="/tek-assets/static/9b3f3c100a870976825b26c189bca0c7/f1aef/banner-main-img.webp" alt="SSSA digital training platform shown across desktop and mobile screens" priority sizes="(max-width: 640px) 100vw, 70vw" /></div>
              <div className="evo-about-project-caption"><span>01 / LEARNING PLATFORM</span><strong>SSSA</strong></div>
            </article>
            <article className="evo-about-project-phone">
              <div className="evo-about-project-phone-image"><SmartImage src="/tek-assets/static/65458ecfb7ba75e5b97423e6c65a2eaa/21465/app-screen-3.webp" alt="VICI sneaker marketplace shopping experience on mobile" sizes="(max-width: 640px) 42vw, 180px" /></div>
              <div className="evo-about-project-caption"><span>02 / MOBILE COMMERCE</span><strong>VICI</strong></div>
            </article>
            <div className="evo-about-project-note"><span>THINK</span><i /><span>MAKE</span><i /><span>GROW</span></div>
          </div>
          <div className="evo-about-project-art-foot"><span>STRATEGY × DESIGN × TECHNOLOGY</span><span>SELECTED DIGITAL EXPERIENCES&nbsp; ↗</span></div>
        </div>
        <div className="evo-about-facts"><div><strong>Dubai</strong><span>Our home base</span></div><div><strong>07</strong><span>Connected services</span></div><div><strong>01</strong><span>Team around your goal</span></div><div><strong>∞</strong><span>Curiosity for what’s next</span></div></div>
      </div></section>

      <section className="evo-section evo-about-story"><div className="evo-shell evo-about-story-grid">
        <Reveal><Eyebrow>Our story</Eyebrow><h2>Evo is short for evolution. It’s also how we work.</h2></Reveal>
        <Reveal className="evo-about-story-copy"><p className="evo-lead">Businesses rarely stand still. Their brands and digital experiences shouldn’t either.</p><p>Evo Smart Technologies brings planning, creative production and digital marketing together so the pieces can support the same business goal. We shape brands, build websites, create content and connect companies with relevant creators and talent—whether you arrive with a defined project or a challenge still taking shape.</p><p>Every project starts by understanding what needs to change, who the work needs to reach and what a useful result would look like. We agree on scope, responsibilities and next steps before production begins, then keep decisions and progress visible as the work develops.</p><TextLink href="/services/">Explore our connected expertise</TextLink></Reveal>
      </div></section>

      <section className="evo-section evo-about-values"><div className="evo-shell"><SectionHeading eyebrow="What guides us" title="Principles we can put into practice." copy="Values only matter when they change how the work gets made. These four shape our conversations, recommendations and standards." /><div className="evo-values-grid">{values.map((value) => <Reveal key={value.number}><article><span>{value.number}</span><h3>{value.title}</h3><p>{value.copy}</p></article></Reveal>)}</div></div></section>

      <section className="evo-section evo-about-model"><div className="evo-shell evo-about-model-grid">
        <Reveal className="evo-about-model-visual"><div className="evo-model-orbit"><span>STRATEGY</span><span>DESIGN</span><span>BUILD</span><span>GROW</span><strong>EVO</strong><i /><i /></div><p>CONNECTED BY DESIGN</p></Reveal>
        <Reveal className="evo-about-model-copy"><Eyebrow light>One connected model</Eyebrow><h2>The whole picture, from the very beginning.</h2><p>A brand decision affects the website. A website decision affects search. A campaign affects the content you need next. Our specialists share context early, so those connections become opportunities rather than problems.</p><ul><li><span>01</span>One brief and a shared definition of success</li><li><span>02</span>The right specialists at the right moments</li><li><span>03</span>One clear view of progress and priorities</li></ul><EvoButton href="/services/" variant="lime">See how we can help</EvoButton></Reveal>
      </div></section>

      <section className="evo-section evo-about-process"><div className="evo-shell"><SectionHeading eyebrow="How we work" title="Structured enough to deliver. Flexible enough to think." copy="Every engagement is different, but the working rhythm stays transparent and collaborative." /><ProcessSteps dark={false} steps={[{ title: "Listen deeply", copy: "Your goals, customers, context and constraints come before our recommendations." }, { title: "Think together", copy: "We make the strategic choices visible and align before investing in execution." }, { title: "Make it real", copy: "You see tangible work early, with clear review points and focused refinement." }, { title: "Keep evolving", copy: "Launch is a learning moment. We help you understand response and plan what follows." }]} /></div></section>

      <section className="evo-section evo-about-people"><div className="evo-shell">
        <SectionHeading eyebrow="A direct working relationship" title="Specialists around the table. Accountability all the way through." copy="Your core team is shaped around the brief, with clear ownership across the four perspectives every modern brand needs." />
        <div className="evo-people-grid">{[{ name: "Strategy", role: "Direction & definition", copy: "Connects the commercial objective, audience insight and creative opportunity." }, { name: "Creative", role: "Identity & expression", copy: "Turns the strategy into a distinctive visual, verbal and content experience." }, { name: "Technology", role: "Experience & engineering", copy: "Makes digital journeys intuitive, reliable, accessible and ready to grow." }, { name: "Growth", role: "Distribution & learning", copy: "Connects the work to the right audiences and turns response into improvement." }].map((person, index) => <article key={person.name}><span>0{index + 1}</span><h3>{person.name}</h3><small>{person.role}</small><p>{person.copy}</p></article>)}</div>
        <Reveal className="evo-about-contact"><div><span>DUBAI / UAE</span><h3>Close enough for a real conversation.<br />Set up for collaboration anywhere.</h3></div><div><p>Visit us at DBC Building, Door No. 118, Dubai, or start with a call from wherever you are.</p><Link href="/contact/">Meet your next creative partner <ArrowIcon /></Link></div></Reveal>
      </div></section>
      <FinalCta title="Let’s build the kind of partnership that moves things forward." copy="Bring your goals, your context and your toughest questions. We’ll bring an open mind and a clear way of working." label="Meet Evo" />
    </main>
  );
}
