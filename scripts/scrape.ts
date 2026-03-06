#!/usr/bin/env tsx
/**
 * Scrapes the Figma developer documentation from developers.figma.com
 * and converts each page to Markdown, organized by section.
 *
 * Usage: npx tsx scripts/scrape.ts
 */

import * as cheerio from "cheerio";
import TurndownService from "turndown";
import { writeFileSync, mkdirSync, existsSync, readFileSync } from "fs";
import { dirname, join } from "path";

const BASE_URL = "https://developers.figma.com";
const DOCS_DIR = join(import.meta.dirname, "..", "docs");
const CONCURRENCY = 5;
const DELAY_MS = 200; // Be polite

// All content URLs from the sitemap (excluding changelogs/updates and search)
const URLS: string[] = JSON.parse(
  readFileSync(join(import.meta.dirname, "urls.json"), "utf-8")
);

const turndown = new TurndownService({
  headingStyle: "atx",
  codeBlockStyle: "fenced",
  bulletListMarker: "-",
});

// Preserve code blocks
turndown.addRule("codeBlocks", {
  filter: (node) =>
    node.nodeName === "PRE" && node.querySelector("code") !== null,
  replacement: (_content, node) => {
    const codeEl = (node as HTMLElement).querySelector("code");
    if (!codeEl) return _content;
    const lang =
      codeEl.className
        ?.split(" ")
        .find((c) => c.startsWith("language-"))
        ?.replace("language-", "") || "";
    const code = codeEl.textContent || "";
    return `\n\`\`\`${lang}\n${code}\n\`\`\`\n`;
  },
});

// Convert internal links to relative markdown links
turndown.addRule("internalLinks", {
  filter: (node) => {
    return (
      node.nodeName === "A" &&
      (node as HTMLAnchorElement).href?.startsWith(BASE_URL)
    );
  },
  replacement: (content, node) => {
    const href = (node as HTMLAnchorElement).getAttribute("href") || "";
    const relativePath = href.replace(BASE_URL, "");
    return `[${content}](${relativePath})`;
  },
});

function urlToFilePath(url: string): string {
  let path = url.replace(BASE_URL, "").replace(/\/$/, "");
  if (!path || path === "") path = "/index";
  // Ensure each URL maps to a unique markdown file
  return join(DOCS_DIR, path + ".md");
}

function urlToDocPath(url: string): string {
  return url.replace(BASE_URL, "").replace(/\/$/, "") || "/index";
}

async function fetchPage(url: string): Promise<string | null> {
  try {
    const res = await fetch(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) FigmaDocsMCP/1.0",
        Accept: "text/html",
      },
    });
    if (!res.ok) {
      console.error(`  HTTP ${res.status}: ${url}`);
      return null;
    }
    return await res.text();
  } catch (err) {
    console.error(`  Fetch error: ${url} — ${err}`);
    return null;
  }
}

function extractContent(html: string, url: string): { title: string; markdown: string } | null {
  const $ = cheerio.load(html);

  // Docusaurus puts main content in <article> or .markdown
  let contentEl = $("article .markdown, article");
  if (contentEl.length === 0) {
    contentEl = $("main .markdown, main article, main .container");
  }
  if (contentEl.length === 0) {
    contentEl = $("main");
  }

  // Get the page title
  const title =
    $("article h1").first().text() ||
    $("h1").first().text() ||
    $("title").text().replace(" | Developer Docs", "").trim();

  // Remove navigation elements, breadcrumbs, footer, TOC sidebar
  contentEl
    .find(
      "nav, .breadcrumbs, .pagination-nav, .table-of-contents, .theme-doc-toc-mobile, .theme-doc-footer, footer, .feedback-widget"
    )
    .remove();

  if (contentEl.length === 0) return null;

  const htmlContent = contentEl.first().html();
  if (!htmlContent) return null;

  let markdown = turndown.turndown(htmlContent);

  // Clean up excessive blank lines
  markdown = markdown.replace(/\n{3,}/g, "\n\n");

  // Add frontmatter
  const docPath = urlToDocPath(url);
  const section = docPath.split("/").filter(Boolean)[1] || "general";
  const fullMarkdown = `---\ntitle: "${title.replace(/"/g, '\\"')}"\nurl: "${url}"\nsection: "${section}"\n---\n\n${markdown}`;

  return { title, markdown: fullMarkdown };
}

async function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function processUrl(
  url: string,
  index: number,
  total: number
): Promise<{ url: string; path: string; title: string } | null> {
  const filePath = urlToFilePath(url);

  // Skip if already scraped
  if (existsSync(filePath)) {
    return null;
  }

  const html = await fetchPage(url);
  if (!html) return null;

  const result = extractContent(html, url);
  if (!result) {
    console.error(`  No content: ${url}`);
    return null;
  }

  // Ensure directory exists
  mkdirSync(dirname(filePath), { recursive: true });
  writeFileSync(filePath, result.markdown, "utf-8");

  const progress = `[${index + 1}/${total}]`;
  console.log(`${progress} ${urlToDocPath(url)} — "${result.title}"`);

  return { url, path: urlToDocPath(url), title: result.title };
}

async function processInBatches(
  urls: string[],
  batchSize: number
): Promise<Array<{ url: string; path: string; title: string }>> {
  const results: Array<{ url: string; path: string; title: string }> = [];
  const total = urls.length;

  for (let i = 0; i < urls.length; i += batchSize) {
    const batch = urls.slice(i, i + batchSize);
    const batchResults = await Promise.all(
      batch.map((url, j) => processUrl(url, i + j, total))
    );
    results.push(
      ...(batchResults.filter(Boolean) as Array<{
        url: string;
        path: string;
        title: string;
      }>)
    );
    if (i + batchSize < urls.length) {
      await delay(DELAY_MS);
    }
  }

  return results;
}

async function buildIndex(
  pages: Array<{ url: string; path: string; title: string }>
): Promise<void> {
  // Group by section
  const sections = new Map<
    string,
    Array<{ url: string; path: string; title: string }>
  >();

  for (const page of pages) {
    const parts = page.path.split("/").filter(Boolean);
    const section = parts.length > 1 ? parts[1] : "general";
    if (!sections.has(section)) sections.set(section, []);
    sections.get(section)!.push(page);
  }

  const index = {
    generatedAt: new Date().toISOString(),
    totalPages: pages.length,
    sections: Object.fromEntries(
      [...sections.entries()].map(([name, sectionPages]) => [
        name,
        {
          count: sectionPages.length,
          pages: sectionPages.map((p) => ({
            path: p.path,
            title: p.title,
            url: p.url,
          })),
        },
      ])
    ),
  };

  writeFileSync(join(DOCS_DIR, "index.json"), JSON.stringify(index, null, 2));
  console.log(`\nIndex written: ${pages.length} pages across ${sections.size} sections`);
}

async function main() {
  console.log(`Scraping ${URLS.length} pages from developers.figma.com`);
  console.log(`Output: ${DOCS_DIR}`);
  console.log(`Concurrency: ${CONCURRENCY}, Delay: ${DELAY_MS}ms\n`);

  mkdirSync(DOCS_DIR, { recursive: true });

  const results = await processInBatches(URLS, CONCURRENCY);

  // Also build index from existing files if some were skipped
  const allPages: Array<{ url: string; path: string; title: string }> = [];
  for (const url of URLS) {
    const filePath = urlToFilePath(url);
    if (existsSync(filePath)) {
      const content = readFileSync(filePath, "utf-8");
      const titleMatch = content.match(/^title: "(.+)"$/m);
      const title = titleMatch ? titleMatch[1] : urlToDocPath(url);
      allPages.push({ url, path: urlToDocPath(url), title });
    }
  }

  await buildIndex(allPages);
  console.log("\nDone!");
}

main().catch(console.error);
