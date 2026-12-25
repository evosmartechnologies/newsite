import { ProcessSteps, WorkSlider } from "./cards";
import HomeServices from "./home-services";
import { Eyebrow, FaqList, FinalCta, Reveal, SectionHeading, SmartImage, TextLink } from "./ui";
import PortraitCycle from "@/components/studio/portrait-cycle";
import { Button } from "@/components/studio/shared";

const homeFaqs = [
  { question: "What kind of projects does Evo take on?", answer: "We support focused projects such as a new identity, website or campaign, as well as connected brand launches and ongoing growth programmes. The right starting point depends on your goal, timing and internal team." },
  { question: "Can we start with just one service?", answer: "Absolutely. Start with the discipline that solves your most immediate need. Because our capabilities are connected, we can add expertise later without losing the strategic thread or making you repeat the brief." },
  { question: "How do we get a cost and timeline?", answer: "Start with a conversation about your objectives, scope, deliverables and target date. We’ll then recommend a practical approach with clear costs, responsibilities and milestones before work begins." },
  { question: "Do you work with teams outside Dubai?", answer: "Yes. We are based in Dubai and can collaborate with ambitious teams across the UAE and internationally using a clear, structured remote working rhythm." },
];

const aiJourneySteps = [
  {
    title: "How can AI automation give your team time back?",
    outcome: "More time for valuable work",
    copy: "We spot repeat admin—like sorting requests, updating records, and preparing reports—and automate the right steps so your team can focus on customers and decisions.",
  },
  {
    title: "Can AI connect and automate your CRM workflows?",
    outcome: "A more connected CRM",
    copy: "We connect your CRM with lead forms, email, calendars, and support tools. New enquiries can be assigned, records updated, and follow-ups triggered without juggling disconnected systems.",
  },
  {
    title: "How can AI help you follow up and convert more leads?",
    outcome: "Timely, relevant follow-up",
    copy: "AI can help qualify enquiries, highlight the best next action, and prepare useful follow-ups. Your people stay in control of the conversation while fewer promising leads slip through the cracks.",
  },
  {
    title: "Can AI improve customer support without losing its human touch?",
    outcome: "Support that scales thoughtfully",
    copy: "An AI assistant can answer common questions using your approved information, then pass unusual or sensitive requests to the right person with the context intact.",
  },
  {
    title: "How do you keep business AI accurate and responsible?",
    outcome: "Trust built into the workflow",
    copy: "We set clear permissions, test real scenarios, and decide where human review belongs—so your team knows what the system can do and when it should hand over.",
  },
  {
    title: "How can you measure AI automation's impact on growth?",
    outcome: "Progress you can measure",
    copy: "We track practical results such as time saved, response speed, lead follow-up, and support resolution. Start with a focused pilot, learn what works, and improve from there.",
  },
];

export default function HomePage() {
  return (
    <main id="main" className="evo-page evo-home-page">
      <section className="home-hero">
        <video className="home-hero-video" autoPlay loop muted playsInline preload="metadata" aria-hidden="true">
          <source src="/images/homepage-banner.mp4" type="video/mp4" />
        </video>
        <div className="wrap hero-copy">
          <span className="hero-badge"><i /> New ideas. Dubai roots. Global ambition.</span>
          <h1>Brands <PortraitCycle /> people<br />can’t scroll past.</h1>
          <p>Evo brings digital strategy, creative production and marketing together to help your business reach the right people and give them a reason to act.</p>
          <div className="hero-actions">
            <Button>Tell us what you’re building</Button>
            <Button href="#expertise" outline>Explore our services</Button>
          </div>
        </div>
      </section>

      <div className="evo-discipline-marquee" aria-label="Evo disciplines"><div><span>Brand strategy</span><i>✳</i><span>Web experiences</span><i>✳</i><span>Digital growth</span><i>✳</i><span>Content & creators</span><i>✳</i><span>Production</span></div></div>

      <section className="evo-section evo-home-about" id="story"><div className="evo-shell">
        <div className="evo-home-about-grid">
          <Reveal><Eyebrow>The Evo difference</Eyebrow><h2>Big-picture thinking.<br /><span>Down-to-earth collaboration.</span></h2></Reveal>
          <Reveal className="evo-home-about-copy"><p>Your brand, website and marketing shouldn’t tell different stories. We shape brands, design and build websites, create content, run digital marketing and connect businesses with relevant creators and talent. Bring us a defined project or a challenge you’re still working through.</p><TextLink href="/about/">Meet Evo Smart Technologies</TextLink></Reveal>
        </div>
        <div className="evo-home-about-facts"><div><strong>07</strong><span>Connected disciplines</span></div><div><strong>01</strong><span>Accountable team</span></div><div><strong>360°</strong><span>Brand perspective</span></div><p>No silos. No black boxes.<br />Just clear thinking and well-made work.</p></div>
      </div></section>

      <HomeServices />

      <section className="evo-section evo-ai-journey" id="ai-journey">
        <div className="evo-shell">
          <div className="evo-ai-journey-heading">
            <div><Eyebrow light>AI &amp; business automation</Eyebrow><h2>What can AI automation<br /><span>do for your business?</span></h2></div>
            <p>From CRM workflow automation to smarter customer support, we connect practical AI solutions to the everyday work that helps a business grow.</p>
          </div>
          <div className="evo-ai-journey-grid">
            <aside className="evo-ai-journey-aside">
              <div className="evo-ai-journey-visual" aria-hidden="true">
                <span>PEOPLE</span><span>DATA</span><div>AI</div><i>OUTCOMES</i>
              </div>
              <h3>Put good work on autopilot.</h3>
              <p>We help teams streamline repetitive tasks, connect their CRM workflows, and make more room for customers and growth.</p>
              <TextLink href="/ai-automation/" light>Explore AI &amp; Automation</TextLink>
            </aside>
            <div className="evo-ai-journey-steps" aria-label="Evo AI delivery approach">
              {aiJourneySteps.map((step, index) => (
                <details key={step.title} name="ai-journey-steps" open={index === 0}>
                  <summary><span>{String(index + 1).padStart(2, "0")}</span><h3>{step.title}</h3><i aria-hidden="true" /></summary>
                  <div className="evo-ai-journey-step-content"><p>{step.copy}</p><span>{step.outcome}</span></div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="evo-section evo-selected-work" id="selected-work"><div className="evo-shell">
        <SectionHeading eyebrow="Selected work" title={<>Work shaped<br />by the brief.</>} copy="Explore projects across digital, marketing and content. Each case study focuses on the context, the decisions and the work delivered; results are included only where approved." />
        <WorkSlider />
        <div className="evo-section-link"><TextLink href="/works/">Explore the full portfolio</TextLink></div>
      </div></section>

      <section className="evo-section evo-home-process"><div className="evo-shell">
        <div className="evo-home-process-intro"><SectionHeading eyebrow="How we work" title="Clear steps. Shared momentum." copy="A simple, transparent process keeps everyone close to the decisions and focused on the outcome." light /><div className="evo-home-process-image"><SmartImage src="/images/studio/process-plan.webp" alt="Collaborative strategy and planning session" sizes="(max-width: 800px) 100vw, 40vw" /><span>YOU’RE PART OF THE PROCESS</span></div></div>
        <ProcessSteps steps={[{ title: "Understand", copy: "We learn about your offer, audience, current challenges and the goals that matter." }, { title: "Set direction", copy: "We agree on scope, priorities, responsibilities, timing and practical measures of progress." }, { title: "Create", copy: "The right specialists develop the strategy, design, content or campaign assets together." }, { title: "Deliver & learn", copy: "We launch, review the agreed signals and identify useful next steps." }]} />
      </div></section>

      <section className="evo-section evo-home-principles"><div className="evo-shell">
        <SectionHeading eyebrow="What you can expect" title="Good work starts with a better working relationship." copy="Trust is built in the day-to-day: honest advice, visible thinking and a team that stays accountable to the details." />
        <div className="evo-principle-grid">
          <Reveal><article><span>01 / CLARITY</span><h3>No guesswork.</h3><p>You’ll know what we’re doing, why it matters and what comes next. Scopes, feedback and decisions stay clear.</p></article></Reveal>
          <Reveal><article><span>02 / COLLABORATION</span><h3>No ivory tower.</h3><p>Your knowledge belongs in the room. We bring fresh perspective and make space for the conversations that improve the work.</p></article></Reveal>
          <Reveal><article><span>03 / CRAFT</span><h3>No shortcuts that show.</h3><p>From the first sentence to the final breakpoint, we care about the details that make an experience feel considered.</p></article></Reveal>
        </div>
        <Reveal className="evo-trust-statement"><span>EVO / A SHARED AMBITION</span><blockquote>“We don’t measure our thinking by how impressive it sounds. We measure it by how useful it becomes.”</blockquote><p>Strategy with substance. Creative with consequence.</p></Reveal>
      </div></section>

      <section className="evo-section evo-faq-section"><div className="evo-shell"><SectionHeading eyebrow="Let’s get practical" title="A few things you might be wondering." copy="The useful answers, before the first call. Have a different question? Tell us what’s on your mind." /><FaqList items={homeFaqs} /></div></section>
      <FinalCta title="Ambition looks better with a plan." copy="Tell us where you want to go. We’ll help you find the clearest, smartest way to move forward." />
    </main>
  );
}
