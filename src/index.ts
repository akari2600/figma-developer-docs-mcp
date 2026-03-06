#!/usr/bin/env node

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { readFileSync, existsSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const DOCS_DIR = join(__dirname, "..", "docs");

interface PageEntry {
  path: string;
  title: string;
  url: string;
}

interface SectionEntry {
  count: number;
  pages: PageEntry[];
}

interface DocsIndex {
  generatedAt: string;
  totalPages: number;
  sections: Record<string, SectionEntry>;
}

function loadIndex(): DocsIndex {
  const indexPath = join(DOCS_DIR, "index.json");
  if (!existsSync(indexPath)) {
    throw new Error(
      `Documentation index not found at ${indexPath}. Run 'npm run scrape' first.`
    );
  }
  return JSON.parse(readFileSync(indexPath, "utf-8"));
}

function loadPage(docPath: string): string | null {
  let normalizedPath = docPath.startsWith("/") ? docPath : "/" + docPath;
  normalizedPath = normalizedPath.replace(/\/$/, "");
  if (!normalizedPath) normalizedPath = "/index";

  const filePath = join(DOCS_DIR, normalizedPath + ".md");
  if (!existsSync(filePath)) return null;
  return readFileSync(filePath, "utf-8");
}

const server = new McpServer({
  name: "figma-developer-docs",
  version: "0.1.0",
});

server.registerTool(
  "read-figma-developer-docs-index",
  {
    title: "Read Figma Developer Docs Index",
    description:
      "Read the Figma developer documentation index. Returns all documentation sections (Plugin API, Widget API, REST API, Code Connect, Embeds, Figma MCP Server, Code/Make) with page listings. Use this first to discover what documentation is available, then use read-figma-developer-docs-pages to read specific pages.",
  },
  async () => {
    const index = loadIndex();
    const sections = Object.entries(index.sections).map(
      ([name, section]) => ({
        section: name,
        pageCount: section.count,
        pages: section.pages.map((p) => ({
          path: p.path,
          title: p.title,
        })),
      })
    );

    return {
      content: [
        {
          type: "text" as const,
          text: JSON.stringify(
            { totalPages: index.totalPages, generatedAt: index.generatedAt, sections },
            null,
            2
          ),
        },
      ],
    };
  }
);

server.registerTool(
  "read-figma-developer-docs-pages",
  {
    title: "Read Figma Developer Docs Pages",
    description:
      "Read specific pages of the Figma developer documentation. Provide page paths from the index (e.g., '/docs/plugins/api/TextNode', '/docs/rest-api/authentication'). Returns the full markdown content of each requested page. You can request multiple pages at once.",
    inputSchema: {
      paths: z
        .array(z.string())
        .describe(
          "Array of documentation page paths to read (e.g., ['/docs/plugins/api/TextNode', '/docs/plugins/working-with-text'])"
        ),
    },
  },
  async ({ paths }) => {
    const results: string[] = [];

    for (const path of paths) {
      const content = loadPage(path);
      if (content) {
        results.push(`--- Page: ${path} ---\n\n${content}`);
      } else {
        results.push(
          `--- Page: ${path} ---\n\nPage not found. Use read-figma-developer-docs-index to see available pages.`
        );
      }
    }

    return {
      content: [{ type: "text" as const, text: results.join("\n\n") }],
    };
  }
);

server.registerTool(
  "search-figma-developer-docs",
  {
    title: "Search Figma Developer Docs",
    description:
      "Search across all Figma developer documentation for a keyword or phrase. Returns matching page paths and relevant excerpts. Useful when you know what you're looking for but not which page it's on.",
    inputSchema: {
      query: z
        .string()
        .describe("Search query — keyword or phrase to find in the documentation"),
      section: z
        .string()
        .optional()
        .describe(
          "Optional: limit search to a specific section (e.g., 'plugins', 'rest-api', 'widgets')"
        ),
      maxResults: z
        .number()
        .optional()
        .default(10)
        .describe("Maximum number of results to return (default: 10)"),
    },
  },
  async ({ query, section, maxResults }) => {
    const index = loadIndex();
    const queryLower = query.toLowerCase();
    const results: Array<{
      path: string;
      title: string;
      excerpt: string;
      score: number;
    }> = [];

    const sectionsToSearch = section
      ? { [section]: index.sections[section] }
      : index.sections;

    for (const [, sectionData] of Object.entries(sectionsToSearch)) {
      if (!sectionData) continue;

      for (const page of sectionData.pages) {
        const content = loadPage(page.path);
        if (!content) continue;

        const contentLower = content.toLowerCase();
        const titleLower = page.title.toLowerCase();

        let score = 0;
        if (titleLower.includes(queryLower)) score += 10;

        let idx = 0;
        let contentMatches = 0;
        while (
          (idx = contentLower.indexOf(queryLower, idx)) !== -1 &&
          contentMatches < 50
        ) {
          contentMatches++;
          idx += queryLower.length;
        }
        score += contentMatches;

        if (score === 0) continue;

        let excerpt = "";
        const firstMatch = contentLower.indexOf(queryLower);
        if (firstMatch !== -1) {
          const start = Math.max(0, firstMatch - 100);
          const end = Math.min(content.length, firstMatch + query.length + 200);
          excerpt = content.slice(start, end).replace(/\n/g, " ").trim();
          if (start > 0) excerpt = "..." + excerpt;
          if (end < content.length) excerpt = excerpt + "...";
        }

        results.push({ path: page.path, title: page.title, excerpt, score });
      }
    }

    results.sort((a, b) => b.score - a.score);
    const topResults = results.slice(0, maxResults || 10);

    return {
      content: [
        {
          type: "text" as const,
          text: JSON.stringify(
            { query, section: section || "all", totalMatches: results.length, results: topResults },
            null,
            2
          ),
        },
      ],
    };
  }
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((err) => {
  console.error("Server error:", err);
  process.exit(1);
});
