import Link from "next/link";
import {
  ArrowIcon,
  EvoButton,
  Eyebrow,
  FaqList,
  FinalCta,
  Reveal,
  SectionHeading,
  TextLink,
} from "./ui";
import SolutionsSpotlightVideo from "./solutions-spotlight-video";
import { solutionPages, type SolutionPageData } from "./solution-page-data";

export default function SolutionDetailPage({ solution }: { solution: SolutionPageData }) {
  const relatedSolutions = solutionPages.filter((item) => item.slug !== solution.slug);

  return (
    <main id="main" className="evo-page evo-solution-page">
      <section className="evo-solution-detail-hero">
        <div className="evo-shell">
          <div className="evo-solution-detail-hero-grid">
            <Reveal className="evo-solution-detail-hero-copy">
              <Link className="evo-solution-breadcrumb" href="/solutions/">
                Solutions <span>/</span> {solution.label}
              </Link>
              <Eyebrow light>{solution.heroEyebrow}</Eyebrow>
              <h1>{solution.heroTitle}</h1>
              <p>{solution.heroCopy}</p>
              <div className="evo-solution-detail-actions">
                <EvoButton href="/contact/" variant="lime">Discuss your goals</EvoButton>
                <TextLink href="#what-we-do" light>Explore this solution</TextLink>
              </div>
            </Reveal>
            <Reveal className="evo-solution-detail-hero-media">
              <SolutionsSpotlightVideo src={solution.video} poster={solution.poster} />
              <span className="evo-solution-video-tag">EVO / SOLUTION FILM</span>
              <span className="evo-solution-video-caption">{solution.visualLabel}</span>
            </Reveal>
          </div>
          <nav className="evo-solution-page-nav" aria-label="On this page">
            <a href="#what-we-do"><span>01</span>What we do<ArrowIcon /></a>
            <a href="#what-it-covers"><span>02</span>What it covers<ArrowIcon /></a>
            <a href="#how-we-work"><span>03</span>How we work<ArrowIcon /></a>
            <a href="#outcomes"><span>04</span>Outcomes<ArrowIcon /></a>
            <a href="#faqs"><span>05</span>FAQs<ArrowIcon /></a>
          </nav>
        </div>
      </section>

      <section className="evo-section evo-solution-what" id="what-we-do">
        <div className="evo-shell">
          <Reveal className="evo-solution-what-inner">
            <SectionHeading
              eyebrow={solution.label}
              title={solution.whatWeDoTitle}
              copy={solution.whatWeDoCopy}
            />
            <div className="evo-solution-what-note">
              <span>THE EVO APPROACH</span>
              <p>Clear direction, considered delivery and outcomes your team can understand.</p>
              <Link href={solution.relatedService.href}>
                {solution.relatedService.title}<ArrowIcon />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="evo-section evo-solution-coverage" id="what-it-covers">
        <div className="evo-shell">
          <Reveal>
            <SectionHeading
              eyebrow="The scope"
              title="What this solution can cover."
              copy="Every engagement is shaped around your goal, existing capabilities and agreed priorities. These are the areas we can bring together."
            />
          </Reveal>
          <div className="evo-solution-coverage-grid">
            {solution.coverage.map((item, index) => (
              <Reveal className="evo-solution-coverage-card" key={item.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
                <i aria-hidden="true"><ArrowIcon /></i>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="evo-section evo-solution-process" id="how-we-work">
        <div className="evo-shell">
          <Reveal>
            <SectionHeading
              eyebrow="How we work"
              title="A clear process from first question to next step."
              copy="The stages stay visible, so your team knows what we are learning, deciding and delivering."
              light
            />
          </Reveal>
          <div className="evo-solution-process-grid">
            {solution.process.map((step, index) => (
              <Reveal className="evo-solution-process-card" key={step.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="evo-section evo-solution-outcomes" id="outcomes">
        <div className="evo-shell">
          <Reveal>
            <SectionHeading
              eyebrow="What outcomes to expect"
              title="Useful progress, built around your business."
              copy="We agree what success means for the brief, then deliver work that gives your team a clearer way to move forward."
            />
          </Reveal>
          <div className="evo-solution-outcomes-grid">
            {solution.outcomes.map((item, index) => (
              <Reveal className="evo-solution-outcome" key={item.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div><h3>{item.title}</h3><p>{item.copy}</p></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="evo-section evo-solution-related">
        <div className="evo-shell">
          <Reveal>
            <SectionHeading
              eyebrow="Explore further"
              title="Connected solutions, when you need them."
              copy="Start with the area that matters now and explore other capabilities when they support the same business goal."
            />
          </Reveal>
          <div className="evo-solution-related-grid">
            {relatedSolutions.map((item) => (
              <Link className="evo-solution-related-card" href={`/solutions/${item.slug}/`} key={item.slug}>
                <span>{item.label}</span>
                <p>{item.menuDescription}</p>
                <ArrowIcon />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="evo-section evo-solution-faq" id="faqs">
        <div className="evo-shell">
          <Reveal>
            <SectionHeading
              eyebrow="Frequently asked questions"
              title="Good questions, clear answers."
              copy={`A few details about ${solution.label.toLowerCase()} and how to get started.`}
            />
            <FaqList items={solution.faqs} />
          </Reveal>
        </div>
      </section>

      <FinalCta
        title="Have a goal in mind? Let's shape the right next step."
        copy="Tell us what you want to improve. We will help connect the right people, capabilities and plan for your brief."
        label="Talk through your brief"
      />
    </main>
  );
}
