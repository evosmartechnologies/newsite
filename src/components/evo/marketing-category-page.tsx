import { readdirSync } from "node:fs";
import path from "node:path";
import Link from "next/link";
import { notFound } from "next/navigation";
import MarketingCapabilityScroller from "./marketing-capability-scroller";
import { marketingCategoryGroups, type MarketingCapability } from "./marketing-category-data";
import { ArrowIcon, Eyebrow, FinalCta } from "./ui";

const categoryImageKeywords: Record<string, string[]> = {
  brand: ["brand", "identity", "strategy", "audience", "research", "market"],
  social: ["social", "community", "creator", "influencer", "content", "instagram"],
  media: ["media", "product", "photo", "video", "campaign", "press"],
  data: ["data", "analytics", "report", "dashboard", "search", "seo"],
  experience: ["experience", "customer", "journey", "user", "chat", "mobile"],
  studio: ["studio", "creative", "photo", "video", "casting", "talent"],
  platforms: ["platform", "website", "wordpress", "interface", "app", "mobile"],
  commerce: ["commerce", "ecommerce", "shop", "retail", "marketplace", "product"],
  "artificial-intelligence": ["ai", "agent", "automation", "chatbot", "workflow", "assistant"],
};

const excludedImageName = /(^|[-_])(logo|icon|favicon|sprite|flag|store-btn|app-store)([-_.]|$)/i;
const imageExtensions = new Set([".avif", ".jpg", ".jpeg", ".png", ".webp"]);

function findStaticImages(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) return findStaticImages(entryPath);
    if (!entry.isFile() || !imageExtensions.has(path.extname(entry.name).toLowerCase())) return [];
    if (excludedImageName.test(entry.name)) return [];

    return [`/${path.relative(path.join(process.cwd(), "public"), entryPath).replace(/\\/g, "/")}`];
  });
}

function getCapabilityImage(item: MarketingCapability, categoryId: string, usedImages: Set<string>) {
  const keywords = [
    ...categoryImageKeywords[categoryId],
    ...item.title.toLowerCase().split(/[^a-z0-9]+/).filter((word) => word.length > 3),
    ...item.serviceName.toLowerCase().split(/[^a-z0-9]+/).filter((word) => word.length > 3),
  ];

  let bestImage = "";
  let bestScore = -1;

  for (const image of staticImages) {
    if (usedImages.has(image)) continue;
    const fileNameWords = new Set(path.basename(image).toLowerCase().split(/[^a-z0-9]+/));
    const score = keywords.reduce((total, word) => total + (fileNameWords.has(word) ? 1 : 0), 0);
    if (score > bestScore) {
      bestImage = image;
      bestScore = score;
    }
  }

  if (!bestImage) throw new Error(`No unique static image available for "${item.title}".`);
  usedImages.add(bestImage);
  return bestImage;
}

const staticImages = findStaticImages(path.join(process.cwd(), "public", "tek-assets", "static")).sort();

const capabilityImages = (() => {
  const usedImages = new Set<string>();
  return new Map(
    marketingCategoryGroups.map((category) => [
      category.id,
      category.capabilities.map((item) => getCapabilityImage(item, category.id, usedImages)),
    ]),
  );
})();

export default function MarketingCategoryPage({
  categoryId,
}: {
  categoryId: string;
}) {
  const category = marketingCategoryGroups.find((item) => item.id === categoryId);
  if (!category) notFound();

  const categoryIndex = marketingCategoryGroups.indexOf(category);
  const images = capabilityImages.get(category.id);
  const capabilities = category.capabilities.map((item, index) => ({
    ...item,
    image: images?.[index] ?? item.image,
    imageAlt: "",
  }));

  return (
    <main id="main" className="evo-page evo-marketing-category-page">
      <section className="evo-marketing-category-page-hero">
        <div className="evo-shell">
          <div className="evo-breadcrumbs">
            <Link href="/services/">Marketing Services</Link>
            <span>/</span>
            <span>{category.title}</span>
          </div>
          <Eyebrow light>{String(categoryIndex + 1).padStart(2, "0")} / Marketing Services</Eyebrow>
          <h1>We are here to help with <span>{category.title.toLowerCase()}.</span></h1>
          <p>{category.description}</p>
          <Link className="evo-marketing-category-page-cta" href="#highlighted-solutions">
            Explore highlighted solutions <ArrowIcon />
          </Link>
          <nav className="evo-marketing-category-page-nav" aria-label="Marketing service categories">
            {marketingCategoryGroups.map((item) => (
              <Link
                href={item.href}
                key={item.id}
                aria-current={item.id === category.id ? "page" : undefined}
              >
                {item.title}
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <section className="evo-section evo-marketing-category" id="highlighted-solutions">
        <div className="evo-shell">
          <MarketingCapabilityScroller categoryTitle={category.title} items={capabilities} />
        </div>
      </section>

      <section className="evo-section evo-marketing-category-related">
        <div className="evo-shell">
          <Eyebrow>Connected expertise</Eyebrow>
          <h2>Explore another marketing category.</h2>
          <nav aria-label="Other marketing service categories">
            {marketingCategoryGroups
              .filter((item) => item.id !== category.id)
              .map((item) => (
                <Link href={item.href} key={item.id}>
                  {item.title} <ArrowIcon />
                </Link>
              ))}
          </nav>
        </div>
      </section>

      <FinalCta
        title={`Let's talk about ${category.title.toLowerCase()}.`}
        copy="Tell us what you want to achieve. We will discuss the context, priorities and a practical next step."
        label="Request a consultation"
      />
    </main>
  );
}
