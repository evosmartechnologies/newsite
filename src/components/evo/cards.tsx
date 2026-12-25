import Link from "next/link";
import type { ServiceContent } from "./service-data";
import { ArrowIcon } from "./ui";
import portfolioData from "@/components/studio/portfolio-data.json";

export function WorkSlider() {
  const projects = portfolioData.map((project) => {
    const slug = project.href.match(/([^/]+)\.html$/)?.[1];
    return { ...project, slug };
  });

  return (
    <div className="evo-work-slider" aria-label="Featured portfolio projects">
      <div className="evo-work-slider-track">
        {[...projects, ...projects].map((project, index) => (
          project.slug ? (
            <Link
              href={`/tek-case/${project.slug}/`}
              className="evo-work-slide"
              key={`${project.slug}-${index}`}
              aria-hidden={index >= projects.length ? "true" : undefined}
              tabIndex={index >= projects.length ? -1 : undefined}
            >
            <div className="evo-work-slide-media">
              <img src={project.front} alt={index >= projects.length ? "" : project.title} loading="lazy" />
              <span>Case study {String((index % projects.length) + 1).padStart(2, "0")}</span>
              <i><ArrowIcon /></i>
            </div>
            <div className="evo-work-slide-copy"><h3>{project.title}</h3><p>View case study</p></div>
            </Link>
          ) : null
        ))}
      </div>
    </div>
  );
}

export function ProcessSteps({ steps, dark = true }: { steps: readonly { title: string; copy: string }[]; dark?: boolean }) {
  return (
    <div className={`evo-process-steps${dark ? " is-dark" : ""}`}>
      {steps.map((step, index) => (
        <article key={step.title}>
          <div className="evo-process-number"><span>{String(index + 1).padStart(2, "0")}</span><i /></div>
          <h3>{step.title}</h3><p>{step.copy}</p>
        </article>
      ))}
    </div>
  );
}

export function RelatedServices({ services }: { services: ServiceContent[] }) {
  return (
    <div className="evo-related-grid">
      {services.map((service) => (
        <Link href={`/services/${service.slug}/`} key={service.slug}>
          <span>{service.eyebrow}</span><h3>{service.title}</h3>
          <div><small>{service.menuLabel}</small><i><ArrowIcon /></i></div>
        </Link>
      ))}
    </div>
  );
}
