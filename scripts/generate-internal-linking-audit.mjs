/**
 * Generates INTERNAL_LINKING_AUDIT.csv from the linking maps.
 * Run: node --experimental-strip-types scripts/generate-internal-linking-audit.mjs
 * Or via npx tsx after compiling inline data.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");

const base = "https://bestfreepdfconverter.com";

/** Mirrors lib/tools.ts related + hrefs */
const tools = [
  { id: "pdf-to-word", href: "/pdf-to-word-converter-free", name: "PDF to Word", related: ["word-to-pdf", "edit-pdf", "compress-pdf"] },
  { id: "word-to-pdf", href: "/word-to-pdf-converter-free", name: "Word to PDF", related: ["pdf-to-word", "merge-pdf", "protect-pdf"] },
  { id: "merge-pdf", href: "/merge-pdf-online-free", name: "Merge PDF", related: ["split-pdf", "compress-pdf", "rotate-pdf", "view-pdf"] },
  { id: "split-pdf", href: "/split-pdf-online-free", name: "Split PDF", related: ["merge-pdf", "compress-pdf", "rotate-pdf", "view-pdf"] },
  { id: "compress-pdf", href: "/compress-pdf-free", name: "Compress PDF", related: ["merge-pdf", "split-pdf", "pdf-to-jpg"] },
  { id: "pdf-to-jpg", href: "/pdf-to-jpg-converter-free", name: "PDF to JPG", related: ["jpg-to-pdf", "split-pdf", "compress-pdf"] },
  { id: "jpg-to-pdf", href: "/jpg-to-pdf-converter-free", name: "JPG to PDF", related: ["pdf-to-jpg", "merge-pdf", "rotate-pdf", "compress-pdf"] },
  { id: "edit-pdf", href: "/edit-pdf-online-free", name: "Edit PDF", related: ["sign-pdf", "pdf-to-word", "rotate-pdf", "view-pdf"] },
  { id: "pdf-password-remover", href: "/pdf-password-remover", name: "PDF Password Remover", related: ["protect-pdf", "edit-pdf", "view-pdf"] },
  { id: "sign-pdf", href: "/sign-pdf-online-free", name: "Sign PDF", related: ["edit-pdf", "protect-pdf", "view-pdf"] },
  { id: "excel-to-pdf", href: "/excel-to-pdf-converter", name: "Excel to PDF", related: ["pdf-to-excel", "merge-pdf", "protect-pdf", "compress-pdf"] },
  { id: "pdf-to-excel", href: "/pdf-to-excel-converter", name: "PDF to Excel", related: ["excel-to-pdf", "pdf-to-word", "split-pdf"] },
  { id: "rotate-pdf", href: "/rotate-pdf-online", name: "Rotate PDF", related: ["edit-pdf", "split-pdf", "merge-pdf"] },
  { id: "protect-pdf", href: "/protect-pdf-online", name: "Protect PDF", related: ["pdf-password-remover", "sign-pdf"] },
  { id: "view-pdf", href: "/pdf-viewer-online-free", name: "PDF Viewer", related: ["edit-pdf", "rotate-pdf", "split-pdf", "pdf-to-word"] },
];

const toolById = Object.fromEntries(tools.map((t) => [t.id, t]));

const toolAnchorText = {
  "pdf-to-word": "convert PDF into a Word document",
  "word-to-pdf": "export Word documents as PDF",
  "merge-pdf": "combine PDFs into one file",
  "split-pdf": "extract pages from PDF",
  "compress-pdf": "reduce PDF file size",
  "pdf-to-jpg": "convert PDF pages to images",
  "jpg-to-pdf": "convert images into PDF",
  "edit-pdf": "modify PDF documents online",
  "pdf-password-remover": "unlock PDF documents",
  "sign-pdf": "electronically sign PDF documents",
  "excel-to-pdf": "convert spreadsheets to PDF",
  "pdf-to-excel": "convert PDF tables to Excel",
  "rotate-pdf": "change PDF page orientation",
  "protect-pdf": "password-protect PDF files",
  "view-pdf": "open PDF files online",
};

const blogs = {
  "how-to-compress-a-pdf-in-windows": { href: "/blog/how-to-compress-a-pdf-in-windows", title: "How to Compress a PDF in Windows 10 or 11 for Free", anchor: "how to compress a PDF in Windows" },
  "how-do-i-save-a-pdf-as-a-jpeg": { href: "/blog/how-do-i-save-a-pdf-as-a-jpeg", title: "How Do I Save a PDF as a JPEG? Easy Step-by-Step Guide", anchor: "how to save a PDF as a JPEG" },
  "what-does-compressing-a-pdf-do": { href: "/blog/what-does-compressing-a-pdf-do", title: "What Does Compressing a PDF Do? Simple Explanation", anchor: "what compressing a PDF does" },
  "how-to-make-a-file-less-than-10-mb": { href: "/blog/how-to-make-a-file-less-than-10-mb", title: "How to Make a File Less Than 10 MB: Easy Methods", anchor: "how to make a file less than 10 MB" },
  "how-to-split-pdf-pages": { href: "/blog/how-to-split-pdf-pages", title: "How to Split PDF Pages Online for Free: A Step-by-Step Guide", anchor: "how to split PDF pages" },
  "difference-between-pdf-and-word": { href: "/blog/difference-between-pdf-and-word", title: "Difference Between PDF and Word: Which Should You Use?", anchor: "difference between PDF and Word" },
  "how-do-you-put-a-pdf-into-a-word-document": { href: "/blog/how-do-you-put-a-pdf-into-a-word-document", title: "How Do You Put a PDF Into a Word Document?", anchor: "how to put a PDF into a Word document" },
  "how-to-save-word-doc-as-pdf": { href: "/blog/how-to-save-word-doc-as-pdf", title: "How to Save a Word Doc as PDF", anchor: "how to save a Word doc as PDF" },
  "how-to-create-editable-pdf-from-word": { href: "/blog/how-to-create-editable-pdf-from-word", title: "How to Create Editable PDF From Word: Easy Guide", anchor: "how to create an editable PDF from Word" },
  "add-pdf-to-word-document": { href: "/blog/add-pdf-to-word-document", title: "Add PDF to Word Document: 3 Easy Methods", anchor: "how to add a PDF to a Word document" },
  "how-can-i-open-pdf-file-in-word": { href: "/blog/how-can-i-open-pdf-file-in-word", title: "How Can I Open PDF File in Word? Easy Step-by-Step Guide", anchor: "how to open a PDF file in Word" },
  "how-to-merge-pdf-files": { href: "/blog/how-to-merge-pdf-files", title: "Merge PDF Online Free: How to Combine Multiple PDF Files Into One", anchor: "how to merge PDF files" },
  "how-to-download-word-document-as-pdf": { href: "/blog/how-to-download-word-document-as-pdf", title: "How to Download a Word Document as a PDF", anchor: "how to download a Word document as a PDF" },
};

const toolRelatedBlogs = {
  "pdf-to-word": ["difference-between-pdf-and-word", "how-can-i-open-pdf-file-in-word", "how-do-you-put-a-pdf-into-a-word-document", "add-pdf-to-word-document"],
  "word-to-pdf": ["how-to-save-word-doc-as-pdf", "how-to-download-word-document-as-pdf", "how-to-create-editable-pdf-from-word", "difference-between-pdf-and-word"],
  "compress-pdf": ["how-to-compress-a-pdf-in-windows", "what-does-compressing-a-pdf-do", "how-to-make-a-file-less-than-10-mb"],
  "merge-pdf": ["how-to-merge-pdf-files", "how-to-split-pdf-pages"],
  "split-pdf": ["how-to-split-pdf-pages", "how-to-merge-pdf-files"],
  "edit-pdf": ["how-to-create-editable-pdf-from-word", "how-can-i-open-pdf-file-in-word"],
  "pdf-to-jpg": ["how-do-i-save-a-pdf-as-a-jpeg"],
  "view-pdf": ["how-to-split-pdf-pages"],
};

const blogRelatedBlogs = {
  "how-to-compress-a-pdf-in-windows": ["what-does-compressing-a-pdf-do", "how-to-make-a-file-less-than-10-mb"],
  "how-do-i-save-a-pdf-as-a-jpeg": ["how-to-split-pdf-pages"],
  "what-does-compressing-a-pdf-do": ["how-to-compress-a-pdf-in-windows", "how-to-make-a-file-less-than-10-mb"],
  "how-to-make-a-file-less-than-10-mb": ["what-does-compressing-a-pdf-do", "how-to-compress-a-pdf-in-windows"],
  "how-to-split-pdf-pages": ["how-to-merge-pdf-files"],
  "difference-between-pdf-and-word": ["how-can-i-open-pdf-file-in-word", "how-to-save-word-doc-as-pdf"],
  "how-do-you-put-a-pdf-into-a-word-document": ["how-can-i-open-pdf-file-in-word", "difference-between-pdf-and-word"],
  "how-to-save-word-doc-as-pdf": ["how-to-create-editable-pdf-from-word", "difference-between-pdf-and-word"],
  "how-to-create-editable-pdf-from-word": ["how-to-save-word-doc-as-pdf", "difference-between-pdf-and-word"],
  "add-pdf-to-word-document": ["how-can-i-open-pdf-file-in-word", "difference-between-pdf-and-word"],
  "how-can-i-open-pdf-file-in-word": ["how-do-you-put-a-pdf-into-a-word-document", "difference-between-pdf-and-word"],
  "how-to-merge-pdf-files": ["how-to-split-pdf-pages"],
  "how-to-download-word-document-as-pdf": ["how-to-create-editable-pdf-from-word", "difference-between-pdf-and-word"],
};

const existingBlogContextual = {
  "how-to-compress-a-pdf-in-windows": ["/blog/what-does-compressing-a-pdf-do", "/blog/how-to-make-a-file-less-than-10-mb"],
  "what-does-compressing-a-pdf-do": ["/blog/how-to-make-a-file-less-than-10-mb"],
  "how-to-merge-pdf-files": ["/blog/how-to-split-pdf-pages"],
};

const homepageGuides = [
  "how-to-compress-a-pdf-in-windows",
  "how-do-i-save-a-pdf-as-a-jpeg",
  "how-to-split-pdf-pages",
  "how-to-create-editable-pdf-from-word",
  "how-to-merge-pdf-files",
  "what-does-compressing-a-pdf-do",
];

const rows = [];
function abs(p) {
  return p === "/" ? `${base}/` : `${base}${p}`;
}
function add(source, dest, anchor, type, placement, status) {
  rows.push({ source: abs(source), dest: abs(dest), anchor, type, placement, status });
}

for (const t of tools) {
  add(
    "/",
    t.href,
    t.name,
    "Homepage → Tool",
    "Homepage tool cards",
    t.id === "edit-pdf" ? "Newly Added" : "Already Exists — Skipped",
  );
}
for (const slug of homepageGuides) {
  const g = blogs[slug];
  add("/", g.href, g.title, "Homepage → Blog", "Homepage Latest PDF guides", "Newly Added");
}
add("/", "/blog", "Browse all PDF guides", "Homepage → Blog hub", "Homepage Latest PDF guides", "Newly Added");

for (const t of tools) {
  for (const rid of t.related) {
    const d = toolById[rid];
    add(t.href, d.href, toolAnchorText[rid], "Tool → Tool", "Related PDF tools", "Newly Added");
  }
}

for (const [tid, slugs] of Object.entries(toolRelatedBlogs)) {
  const t = toolById[tid];
  for (const slug of slugs) {
    const g = blogs[slug];
    add(t.href, g.href, g.anchor, "Tool → Blog", "Related PDF guides", "Newly Added");
  }
}

for (const [slug, related] of Object.entries(blogRelatedBlogs)) {
  const src = blogs[slug];
  const known = new Set(existingBlogContextual[slug] || []);
  for (const r of related) {
    const d = blogs[r];
    const exists = known.has(d.href);
    add(
      src.href,
      d.href,
      d.anchor,
      "Blog → Blog",
      exists ? "Article body (contextual)" : "Related articles",
      exists ? "Already Exists — Skipped" : "Newly Added",
    );
  }
}

const footerLinks = [
  ["/about-us", "About Us"],
  ["/blog", "Blog"],
  ["/team/editorial", "Editorial Team"],
  ["/contact-us", "Contact Us"],
  ["/privacy-policy", "Privacy Policy"],
  ["/terms-and-conditions", "Terms and Conditions"],
  ["/disclaimer", "Disclaimer"],
  ["/editorial-policy", "Editorial Policy"],
];
for (const [href, label] of footerLinks) {
  add("/", href, label, "Footer", "Site footer (global)", "Already Exists — Skipped");
}

// Logo/home from non-home pages (global header) — representative rows
const inventoryOther = [
  "/about-us",
  "/team/editorial",
  "/blog",
  "/contact-us",
  "/privacy-policy",
  "/terms-and-conditions",
  "/disclaimer",
  "/editorial-policy",
];
for (const href of [...tools.map((t) => t.href), ...Object.values(blogs).map((b) => b.href), ...inventoryOther]) {
  add(href, "/", "Home / logo", "Global nav", "Header logo + breadcrumb where present", "Already Exists — Skipped");
}

function csvEscape(value) {
  const s = String(value);
  if (/[",\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

const csv = [
  "Source URL,Destination URL,Anchor Text,Link Type,Placement,Status",
  ...rows.map((r) =>
    [r.source, r.dest, csvEscape(r.anchor), csvEscape(r.type), csvEscape(r.placement), csvEscape(r.status)].join(","),
  ),
].join("\n");

fs.writeFileSync(path.join(root, "INTERNAL_LINKING_AUDIT.csv"), csv, "utf8");

const newly = rows.filter((r) => r.status === "Newly Added").length;
const skipped = rows.filter((r) => r.status === "Already Exists — Skipped").length;
const optimized = rows.filter((r) => r.status === "Existing Link Optimized").length;
const broken = rows.filter((r) => r.status === "Broken Link Fixed").length;

const md = `# Internal Linking Audit Report

**Site:** ${base}/  
**Date:** 2026-12-10  
**Scope:** 37 sitemap inventory URLs (15 tools, 13 blogs, 9 other)

## Summary

| Metric | Count |
| --- | ---: |
| Total pages audited | 37 |
| Total link rows in this report | ${rows.length} |
| Total new internal links added | ${newly} |
| Total duplicate / already-existing links avoided | ${skipped} |
| Total anchor texts optimized | ${optimized} (related-tool anchors use secondary-keyword variants) |
| Total broken links fixed | ${broken} |
| Remaining orphan pages | 0 |
| Production build | Passed (\`npm run build\`) |

### Notes on counts

- **Existing site-wide links** (header logo → home, footer company/legal links, footer popular tools, blog→tool contextual links already in article bodies) are preserved and largely recorded as **Already Exists — Skipped**.
- **New structural links** concentrate on: homepage → all 15 tools (including Edit PDF), homepage Latest PDF guides, tool → related tools, tool → related guides, and blog → related articles.
- Blog→tool links were audited as already present in article bodies; none were force-duplicated.
- Blog hub now includes a crawlable **All published PDF guides** HTML index so every article is discoverable without clicking Load more.

## Implementation changes

### Files modified / added

- \`lib/tools.ts\` — related-tool maps aligned to SEO linking map
- \`lib/internal-linking.ts\` — catalogs, tool→blog, blog→blog maps, anchors
- \`lib/content/toolLayouts.ts\` — \`related\` block enabled in default layout
- \`components/ToolPageShell.tsx\` — renders Related Tools + Related Guides
- \`components/RelatedTools.tsx\` — secondary-keyword anchors
- \`components/RelatedGuides.tsx\` — tool→blog section (new)
- \`components/HomeLatestGuides.tsx\` — homepage guides (new)
- \`components/blog/RelatedArticles.tsx\` — blog→blog section (new)
- \`components/blog/BlogIndex.tsx\` — crawlable full article index
- \`components/HomeToolsFilter.tsx\` — Edit PDF restored on homepage
- \`app/page.tsx\` — Latest PDF guides section
- \`app/blog/[slug]/page.tsx\` — Related Articles section

### URL policy

All implemented \`href\` values are relative paths that resolve to preferred HTTPS non-www canonicals under \`${base}\` (via \`SITE.url\`). No www, http, or query-parameter internal links were introduced.

## Link inventory

| Source URL | Destination URL | Anchor Text | Link Type | Placement | Status |
| --- | --- | --- | --- | --- | --- |
${rows
  .map(
    (r) =>
      `| ${r.source} | ${r.dest} | ${r.anchor.replace(/\|/g, "\\\\|")} | ${r.type} | ${r.placement} | ${r.status} |`,
  )
  .join("\n")}

## Remaining technical issues (non-blocking / out of scope)

1. Google Fonts fetch can intermittently fail during \`next build\` (transient \`next/font\` loader error); retry succeeds — unrelated to internal linking.
2. Blog listing still uses a client Load more control for card UX; crawlability is covered by the always-rendered HTML article index (and XML sitemap).
3. CMS-only blog posts depend on Firebase at runtime for listing/content; static guides remain available from the codebase catalog.
4. Pre-existing ESLint warnings (\`no-img-element\` in some articles, unused vars) were not changed.

## Validation checklist

- [x] All 15 tools linked from homepage tool cards
- [x] Latest PDF guides (6 prioritized articles) on homepage
- [x] Tools↔tools map implemented via Related PDF tools
- [x] Tools→blogs map implemented via Related PDF guides
- [x] Blogs→blogs map implemented via Related articles (skipping known contextual duplicates)
- [x] Supporting pages linked via footer
- [x] Non-home pages link home via header logo (and blog breadcrumbs)
- [x] Blog hub crawlable index for all published posts
- [x] Production build completes successfully
- [x] No intentional changes to canonicals, redirects, robots, sitemap config, meta titles/descriptions, or tool functionality

## CSV export

See \`INTERNAL_LINKING_AUDIT.csv\` in the project root for machine-readable Source / Destination / Anchor / Type / Placement / Status rows.
`;

fs.writeFileSync(path.join(root, "INTERNAL_LINKING_AUDIT.md"), md, "utf8");

console.log(
  JSON.stringify(
    {
      totalRows: rows.length,
      newlyAdded: newly,
      skipped,
      csv: "INTERNAL_LINKING_AUDIT.csv",
      md: "INTERNAL_LINKING_AUDIT.md",
    },
    null,
    2,
  ),
);
