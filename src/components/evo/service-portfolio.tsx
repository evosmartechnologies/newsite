import Link from "next/link";
import portfolioData from "@/components/studio/portfolio-data.json";
import { getServiceCategory } from "./service-tree-data";
import { Reveal, SectionHeading, SmartImage } from "./ui";

function getWorkSlug(href: string) {
  return href.match(/([^/]+)\.html$/)?.[1];
}

export default function ServicePortfolio({ categorySlug }: { categorySlug: string }) {
  const category = getServiceCategory(categorySlug);
  if (!category) throw new Error(`Unknown service category: ${categorySlug}`);

  const projects = category.services.reduce<typeof portfolioData>((selected, service) => {
    const project = portfolioData.find((item) => getWorkSlug(item.href) === service.workSlug);
    if (!project) throw new Error(`Unknown portfolio project: ${service.workSlug}`);
    if (!selected.some((item) => item.title === project.title)) selected.push(project);
    return selected;
  }, []).slice(0, 3);

  return (
    <section className="evo-section evo-service-portfolio">
      <div className="evo-shell">
        <SectionHeading eyebrow="Selected portfolio" title={`Relevant work across ${category.name.toLowerCase()}.`} copy="Explore projects from our wider portfolio. Each engagement has its own brief and context; we will discuss the work that best matches yours." />
        <div className="evo-service-portfolio-grid">
          {projects.map((project) => {
            const slug = getWorkSlug(project.href);
            if (!slug) throw new Error(`Portfolio project has no route: ${project.href}`);
            return (
              <Reveal key={project.title}>
                <Link href={`/tek-case/${slug}/`}>
                  <div className="evo-service-portfolio-image"><SmartImage src={project.front} alt={`${project.title} project`} sizes="(max-width: 700px) 100vw, 33vw" /><span>VIEW PROJECT ↗</span></div>
                  <div className="evo-service-portfolio-copy"><span>SELECTED EVO PROJECT</span><h3>{project.title}</h3><p>{project.description}</p></div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
