import type { Metadata } from "next";
import { notFound } from "next/navigation";
import fs from "node:fs";
import path from "node:path";
import portfolioData from "@/components/studio/portfolio-data.json";
import { projects } from "@/components/studio/content";
import styles from "./case-readability.module.css";

type Project = (typeof projects)[number];
type CaseProject = Extract<Project, { externalUrl: string }>;
type PortfolioProject = (typeof portfolioData)[number];

type CaseCopy = {
  title: string;
  description: string;
};

type CaseAssets = {
  body: string;
  commonStyle: string;
  pageStyle: string;
};

type PageProps = {
  params: Promise<{ slug: string }>;
};

const caseTitleOverrides: Record<string, string> = {
  "alif-play": "AlifPlay",
  kinekt: "Kinekt",
  "rise-up-kings": "Rise Up Kings",
  "waste-connections": "Waste Connections",
};

const caseDescriptionOverrides: Record<string, string> = {
  "waste-connections":
    "Waste Connections explores a smarter approach to waste management, making useful services easier to find and the next step easier to take.",
};

const caseProjects = projects.filter(
  (project): project is CaseProject => "externalUrl" in project,
);

function findCaseProject(slug: string): CaseProject | undefined {
  return caseProjects.find((project) => project.slug === `tek-${slug}`);
}

function findPortfolioProject(slug: string): PortfolioProject | undefined {
  return portfolioData.find((project) => {
    const fileName = project.href.split("/").pop()?.replace(/\.html$/i, "");
    return fileName?.toLowerCase() === slug.toLowerCase();
  });
}

function getCaseCopy(slug: string): CaseCopy | undefined {
  const project = findCaseProject(slug);
  if (!project) return undefined;

  const portfolioProject = findPortfolioProject(slug);
  return {
    title:
      caseTitleOverrides[slug.toLowerCase()] ??
      portfolioProject?.title ??
      project.name.split(/[:|]/)[0].trim(),
    description:
      portfolioProject?.description ??
      caseDescriptionOverrides[slug.toLowerCase()] ??
      project.summary,
  };
}

function getCaseAssets(slug: string): CaseAssets | undefined {
  const casesDirectory = path.join(process.cwd(), "public", "tek-cases");
  const files = fs.readdirSync(casesDirectory);
  const bodyFile = files.find(
    (file) => file.toLowerCase() === `${slug.toLowerCase()}.body.html`,
  );
  if (!bodyFile) return undefined;

  const stem = bodyFile.replace(/\.body\.html$/i, "");
  const metaFile = files.find(
    (file) => file.toLowerCase() === `${stem.toLowerCase()}.meta.txt`,
  );
  if (!metaFile) {
    throw new Error(`Missing case study stylesheet metadata for "${slug}".`);
  }

  const stylesFromMeta = fs
    .readFileSync(path.join(casesDirectory, metaFile), "utf8")
    .split(/\r?\n/)
    .filter(Boolean);
  if (stylesFromMeta.length < 2) {
    throw new Error(`Incomplete case study stylesheet metadata for "${slug}".`);
  }

  return {
    body: fs.readFileSync(path.join(casesDirectory, bodyFile), "utf8"),
    commonStyle: stylesFromMeta[0],
    pageStyle: stylesFromMeta[1],
  };
}

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function replaceWithContactHref(openingTag: string): string {
  if (/\bhref\s*=/i.test(openingTag)) {
    return openingTag.replace(
      /\bhref\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/i,
      'href="/contact/"',
    );
  }
  return openingTag.replace(/<a\b/i, '<a href="/contact/"');
}

function routeCaseButtonsToContact(html: string): string {
  const updatedLinks = html.replace(
    /<a\b[^>]*>[\s\S]*?<\/a>/gi,
    (anchor) => {
      const openingTag = anchor.match(/^<a\b[^>]*>/i)?.[0];
      if (!openingTag) return anchor;

      const className =
        openingTag.match(/\bclass\s*=\s*(["'])(.*?)\1/i)?.[2] ?? "";
      const href =
        openingTag.match(/\bhref\s*=\s*(["'])(.*?)\1/i)?.[2] ?? "";
      const isButtonLink =
        /(?:^|\s)[\w-]*(?:btn|button|cta)[\w-]*(?=\s|$)/i.test(className);
      const isStoreBadge =
        /(?:app[_-]?store|google[_-]?play|play[_-]?store)/i.test(anchor);
      const isContactLink = /contact(?:\.html)?(?:[/?#]|$)/i.test(href);
      if (!isButtonLink && !isStoreBadge && !isContactLink) return anchor;

      return (
        replaceWithContactHref(openingTag) +
        anchor.slice(openingTag.length, -"</a>".length) +
        anchor.slice(-"</a>".length)
      );
    },
  );

  return updatedLinks.replace(
    /<button\b[^>]*>[\s\S]*?<\/button>/gi,
    (button) => {
      const openingTag = button.match(/^<button\b[^>]*>/i)?.[0];
      if (!openingTag) return button;

      const className =
        openingTag.match(/\bclass\s*=\s*(["'])(.*?)\1/i)?.[2] ?? "";
      const isCtaButton =
        /(?:^|\s)[\w-]*(?:btn|cta)[\w-]*(?=\s|$)/i.test(className);
      if (!isCtaButton || /\b(?:accordion|nav-link)\b/i.test(className)) {
        return button;
      }

      const attributes = openingTag
        .slice("<button".length, -1)
        .replace(/\s+(?:type|formaction|onclick)\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "");
      return (
        `<a href="/contact/"${attributes}>` +
        button.slice(openingTag.length, -"</button>".length) +
        "</a>"
      );
    },
  );
}

function fixTextEncoding(html: string): string {
  const replacements: Array<[string, string]> = [
    ["â€™", "’"],
    ["â€˜", "‘"],
    ["â€œ", "“"],
    ["â€", "”"],
    ["â€“", "–"],
    ["â€”", "—"],
    ["â€¦", "…"],
    ["Â ", " "],
    ["Â ", " "],
    ["Ã©", "é"],
    ["Ã¨", "è"],
    ["Ã¡", "á"],
    ["Ã³", "ó"],
    ["Ã±", "ñ"],
    ["Ã—", "×"],
  ];

  return replacements.reduce(
    (content, [incorrect, corrected]) =>
      content.replaceAll(incorrect, corrected),
    html,
  );
}

function updateCaseHeading(html: string, title: string): string {
  return html.replace(
    /<(h[1-6])\b([^>]*)>[\s\S]*?<\/\1>/i,
    (_match, tagName: string, attributes: string) =>
      `<${tagName}${attributes}>${escapeHtml(title)}</${tagName}>`,
  );
}

function removeImageSrcsets(html: string): string {
  return html.replace(/<img\b[^>]*>/gi, (tag) =>
    tag.replace(
      /\s+srcset\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/i,
      "",
    ),
  );
}

function localizeCaseAssetReferences(html: string): string {
  return html
    .replace(
      /https?:\/\/127\.0\.0\.1:8081\/(static|blogs|images|wp-content)\//gi,
      "/tek-assets/$1/",
    )
    .replace(
      /(?:\.\.\/)+(static|blogs|images|wp-content)\//gi,
      "/tek-assets/$1/",
    )
    .replace(
      /(^|["'(=\s])\/(static|blogs|images|wp-content)\//gi,
      "$1/tek-assets/$2/",
    )
    .replace(
      /(^|["'(=\s])(?:\.\/)?(static|blogs|images|wp-content)\//gi,
      "$1/tek-assets/$2/",
    );
}

export function generateStaticParams() {
  return caseProjects.map((project) => ({
    slug: project.slug.replace(/^tek-/, ""),
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const copy = getCaseCopy(slug);
  if (!copy) notFound();

  return {
    title: `${copy.title} | Project story`,
    description: copy.description,
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const copy = getCaseCopy(slug);
  const assets = getCaseAssets(slug);
  if (!copy || !assets) notFound();

  const body = removeImageSrcsets(
    routeCaseButtonsToContact(
      updateCaseHeading(
        localizeCaseAssetReferences(fixTextEncoding(assets.body)),
        copy.title,
      ),
    ),
  );

  return (
    <main id="main" className="tek-native-case">
      <link rel="stylesheet" href={assets.commonStyle} />
      <link rel="stylesheet" href={assets.pageStyle} />
      <div
        className={`tek-native-case-body ${styles.readability}`}
        dangerouslySetInnerHTML={{ __html: body }}
      />
    </main>
  );
}
