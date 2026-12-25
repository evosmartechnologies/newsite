const baseUrl = process.env.BASE_URL || "http://127.0.0.1:3000";
const routes = [
  "/",
  "/about/",
  "/services/",
  "/services/brand-strategy-identity/",
  "/services/web-design-development/",
  "/services/seo-digital-marketing/",
  "/services/content-marketing/",
  "/services/influencer-marketing/",
  "/services/talent-management/",
  "/services/photography-video-production/",
];

const pages = await Promise.all(routes.map(async (route) => {
  const response = await fetch(new URL(route, baseUrl));
  const html = await response.text();
  const title = html.match(/<title>(.*?)<\/title>/)?.[1] || "";
  const description = html.match(/<meta name="description" content="(.*?)"/)?.[1] || "";
  const h1Count = (html.match(/<h1\b/g) || []).length;
  const h2Count = (html.match(/<h2\b/g) || []).length;
  const decodeHtml = (value) => value.replaceAll("&amp;", "&");
  const hrefs = [...html.matchAll(/href="([^"]+)"/g)].map((match) => decodeHtml(match[1]));
  const images = [...html.matchAll(/<img[^>]+src="([^"]+)"/g)].map((match) => decodeHtml(match[1]));
  const ids = new Set([...html.matchAll(/id="([^"]+)"/g)].map((match) => match[1]));
  const errors = [];
  if (response.status !== 200) errors.push(`HTTP ${response.status}`);
  if (!title) errors.push("Missing title");
  if (!description) errors.push("Missing description");
  if (h1Count !== 1) errors.push(`${h1Count} H1 elements`);
  if (h2Count < 3) errors.push(`Only ${h2Count} H2 elements`);
  for (const href of hrefs.filter((href) => href.startsWith("#"))) {
    if (!ids.has(href.slice(1))) errors.push(`Missing anchor target ${href}`);
  }
  return { route, title, description, html, hrefs, images, errors };
}));

const titles = new Set();
const descriptions = new Set();
const internalUrls = new Set();
const imageUrls = new Set();
for (const page of pages) {
  if (titles.has(page.title)) page.errors.push("Duplicate title");
  if (descriptions.has(page.description)) page.errors.push("Duplicate description");
  titles.add(page.title);
  descriptions.add(page.description);
  for (const href of page.hrefs) {
    if (href.startsWith("/") && !href.startsWith("/_next/")) internalUrls.add(new URL(href, baseUrl).href);
  }
  for (const src of page.images) {
    if (src.startsWith("/")) imageUrls.add(new URL(src, baseUrl).href);
  }
}

const checkUrls = async (urls) => Promise.all([...urls].map(async (url) => {
  try {
    const response = await fetch(url);
    return { url, status: response.status };
  } catch (error) {
    return { url, status: String(error) };
  }
}));

const linkResults = await checkUrls(internalUrls);
const imageResults = await checkUrls(imageUrls);
const brokenLinks = linkResults.filter((result) => result.status !== 200);
const brokenImages = imageResults.filter((result) => result.status !== 200);
const pageErrors = pages.flatMap((page) => page.errors.map((error) => `${page.route}: ${error}`));

for (const page of pages) console.log(`${page.errors.length ? "FAIL" : "PASS"} ${page.route} — ${page.title}`);
console.log(`Checked ${pages.length} pages, ${internalUrls.size} internal links, and ${imageUrls.size} local images.`);
if (brokenLinks.length) console.log("Broken links:", brokenLinks);
if (brokenImages.length) console.log("Broken images:", brokenImages);
if (pageErrors.length || brokenLinks.length || brokenImages.length) {
  console.error("Page errors:", pageErrors);
  process.exit(1);
}
console.log("All page, metadata, anchor, internal-link, and image checks passed.");
