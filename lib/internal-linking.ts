import { blogPosts } from "@/lib/blog";
import { toolsById, type ToolId } from "@/lib/tools";

export type BlogSlug =
  | "how-to-compress-a-pdf-in-windows"
  | "how-do-i-save-a-pdf-as-a-jpeg"
  | "what-does-compressing-a-pdf-do"
  | "how-to-make-a-file-less-than-10-mb"
  | "how-to-split-pdf-pages"
  | "difference-between-pdf-and-word"
  | "how-do-you-put-a-pdf-into-a-word-document"
  | "how-to-save-word-doc-as-pdf"
  | "how-to-create-editable-pdf-from-word"
  | "add-pdf-to-word-document"
  | "how-can-i-open-pdf-file-in-word"
  | "how-to-merge-pdf-files"
  | "how-to-download-word-document-as-pdf";

export type BlogLinkMeta = {
  slug: BlogSlug;
  href: string;
  title: string;
  /** Descriptive secondary-keyword style anchor */
  anchor: string;
};

/** Canonical catalog for all inventory blog posts (static + CMS). */
export const blogLinkCatalog: Record<BlogSlug, BlogLinkMeta> = {
  "how-to-compress-a-pdf-in-windows": {
    slug: "how-to-compress-a-pdf-in-windows",
    href: "/blog/how-to-compress-a-pdf-in-windows",
    title: "How to Compress a PDF in Windows 10 or 11 for Free",
    anchor: "how to compress a PDF in Windows",
  },
  "how-do-i-save-a-pdf-as-a-jpeg": {
    slug: "how-do-i-save-a-pdf-as-a-jpeg",
    href: "/blog/how-do-i-save-a-pdf-as-a-jpeg",
    title: "How Do I Save a PDF as a JPEG? Easy Step-by-Step Guide",
    anchor: "how to save a PDF as a JPEG",
  },
  "what-does-compressing-a-pdf-do": {
    slug: "what-does-compressing-a-pdf-do",
    href: "/blog/what-does-compressing-a-pdf-do",
    title: "What Does Compressing a PDF Do? Simple Explanation",
    anchor: "what compressing a PDF does",
  },
  "how-to-make-a-file-less-than-10-mb": {
    slug: "how-to-make-a-file-less-than-10-mb",
    href: "/blog/how-to-make-a-file-less-than-10-mb",
    title: "How to Make a File Less Than 10 MB: Easy Methods",
    anchor: "how to make a file less than 10 MB",
  },
  "how-to-split-pdf-pages": {
    slug: "how-to-split-pdf-pages",
    href: "/blog/how-to-split-pdf-pages",
    title: "How to Split PDF Pages Online for Free: A Step-by-Step Guide",
    anchor: "how to split PDF pages",
  },
  "difference-between-pdf-and-word": {
    slug: "difference-between-pdf-and-word",
    href: "/blog/difference-between-pdf-and-word",
    title: "Difference Between PDF and Word: Which Should You Use?",
    anchor: "difference between PDF and Word",
  },
  "how-do-you-put-a-pdf-into-a-word-document": {
    slug: "how-do-you-put-a-pdf-into-a-word-document",
    href: "/blog/how-do-you-put-a-pdf-into-a-word-document",
    title: "How Do You Put a PDF Into a Word Document?",
    anchor: "how to put a PDF into a Word document",
  },
  "how-to-save-word-doc-as-pdf": {
    slug: "how-to-save-word-doc-as-pdf",
    href: "/blog/how-to-save-word-doc-as-pdf",
    title: "How to Save a Word Doc as PDF",
    anchor: "how to save a Word doc as PDF",
  },
  "how-to-create-editable-pdf-from-word": {
    slug: "how-to-create-editable-pdf-from-word",
    href: "/blog/how-to-create-editable-pdf-from-word",
    title: "How to Create Editable PDF From Word: Easy Guide",
    anchor: "how to create an editable PDF from Word",
  },
  "add-pdf-to-word-document": {
    slug: "add-pdf-to-word-document",
    href: "/blog/add-pdf-to-word-document",
    title: "Add PDF to Word Document: 3 Easy Methods",
    anchor: "how to add a PDF to a Word document",
  },
  "how-can-i-open-pdf-file-in-word": {
    slug: "how-can-i-open-pdf-file-in-word",
    href: "/blog/how-can-i-open-pdf-file-in-word",
    title: "How Can I Open PDF File in Word? Easy Step-by-Step Guide",
    anchor: "how to open a PDF file in Word",
  },
  "how-to-merge-pdf-files": {
    slug: "how-to-merge-pdf-files",
    href: "/blog/how-to-merge-pdf-files",
    title: "Merge PDF Online Free: How to Combine Multiple PDF Files Into One",
    anchor: "how to merge PDF files",
  },
  "how-to-download-word-document-as-pdf": {
    slug: "how-to-download-word-document-as-pdf",
    href: "/blog/how-to-download-word-document-as-pdf",
    title: "How to Download a Word Document as a PDF",
    anchor: "how to download a Word document as a PDF",
  },
};

/** Tools → blogs from the internal linking map. */
export const toolRelatedBlogs: Partial<Record<ToolId, BlogSlug[]>> = {
  "pdf-to-word": [
    "difference-between-pdf-and-word",
    "how-can-i-open-pdf-file-in-word",
    "how-do-you-put-a-pdf-into-a-word-document",
    "add-pdf-to-word-document",
  ],
  "word-to-pdf": [
    "how-to-save-word-doc-as-pdf",
    "how-to-download-word-document-as-pdf",
    "how-to-create-editable-pdf-from-word",
    "difference-between-pdf-and-word",
  ],
  "compress-pdf": [
    "how-to-compress-a-pdf-in-windows",
    "what-does-compressing-a-pdf-do",
    "how-to-make-a-file-less-than-10-mb",
  ],
  "merge-pdf": ["how-to-merge-pdf-files", "how-to-split-pdf-pages"],
  "split-pdf": ["how-to-split-pdf-pages", "how-to-merge-pdf-files"],
  "edit-pdf": [
    "how-to-create-editable-pdf-from-word",
    "how-can-i-open-pdf-file-in-word",
  ],
  "pdf-to-jpg": ["how-do-i-save-a-pdf-as-a-jpeg"],
  "view-pdf": ["how-to-split-pdf-pages"],
};

/** Blogs → blogs from the internal linking map. */
export const blogRelatedBlogs: Partial<Record<BlogSlug, BlogSlug[]>> = {
  "how-to-compress-a-pdf-in-windows": [
    "what-does-compressing-a-pdf-do",
    "how-to-make-a-file-less-than-10-mb",
  ],
  "how-do-i-save-a-pdf-as-a-jpeg": ["how-to-split-pdf-pages"],
  "what-does-compressing-a-pdf-do": [
    "how-to-compress-a-pdf-in-windows",
    "how-to-make-a-file-less-than-10-mb",
  ],
  "how-to-make-a-file-less-than-10-mb": [
    "what-does-compressing-a-pdf-do",
    "how-to-compress-a-pdf-in-windows",
  ],
  "how-to-split-pdf-pages": ["how-to-merge-pdf-files"],
  "difference-between-pdf-and-word": [
    "how-can-i-open-pdf-file-in-word",
    "how-to-save-word-doc-as-pdf",
  ],
  "how-do-you-put-a-pdf-into-a-word-document": [
    "how-can-i-open-pdf-file-in-word",
    "difference-between-pdf-and-word",
  ],
  "how-to-save-word-doc-as-pdf": [
    "how-to-create-editable-pdf-from-word",
    "difference-between-pdf-and-word",
  ],
  "how-to-create-editable-pdf-from-word": [
    "how-to-save-word-doc-as-pdf",
    "difference-between-pdf-and-word",
  ],
  "add-pdf-to-word-document": [
    "how-can-i-open-pdf-file-in-word",
    "difference-between-pdf-and-word",
  ],
  "how-can-i-open-pdf-file-in-word": [
    "how-do-you-put-a-pdf-into-a-word-document",
    "difference-between-pdf-and-word",
  ],
  "how-to-merge-pdf-files": ["how-to-split-pdf-pages"],
  "how-to-download-word-document-as-pdf": [
    "how-to-create-editable-pdf-from-word",
    "difference-between-pdf-and-word",
  ],
};

/** Preferred descriptive anchors for tool destinations. */
export const toolAnchorText: Record<ToolId, string> = {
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

/** Homepage latest guides priority list. */
export const homepageLatestGuideSlugs: BlogSlug[] = [
  "how-to-compress-a-pdf-in-windows",
  "how-do-i-save-a-pdf-as-a-jpeg",
  "how-to-split-pdf-pages",
  "how-to-create-editable-pdf-from-word",
  "how-to-merge-pdf-files",
  "what-does-compressing-a-pdf-do",
];

export function getToolRelatedBlogLinks(toolId: ToolId): BlogLinkMeta[] {
  return (toolRelatedBlogs[toolId] ?? []).map((slug) => blogLinkCatalog[slug]);
}

/**
 * Blog→blog destinations already present as contextual links in article bodies.
 * Related Articles must skip these to avoid duplicate internal links.
 */
export const existingBlogContextualLinks: Partial<
  Record<BlogSlug, string[]>
> = {
  "how-to-compress-a-pdf-in-windows": [
    "/blog/what-does-compressing-a-pdf-do",
    "/blog/how-to-make-a-file-less-than-10-mb",
  ],
  "what-does-compressing-a-pdf-do": [
    "/blog/how-to-make-a-file-less-than-10-mb",
  ],
  "how-to-merge-pdf-files": ["/blog/how-to-split-pdf-pages"],
};

export function getBlogRelatedBlogLinks(
  slug: string,
  excludeHrefs: string[] = [],
): BlogLinkMeta[] {
  const related = blogRelatedBlogs[slug as BlogSlug] ?? [];
  const known = existingBlogContextualLinks[slug as BlogSlug] ?? [];
  const excluded = new Set(
    [...excludeHrefs, ...known].map(normalizeInternalPath),
  );
  return related
    .map((s) => blogLinkCatalog[s])
    .filter((item) => !excluded.has(normalizeInternalPath(item.href)));
}

export function getHomepageLatestGuides(): BlogLinkMeta[] {
  return homepageLatestGuideSlugs.map((slug) => {
    const catalog = blogLinkCatalog[slug];
    const staticPost = blogPosts.find((p) => p.slug === slug);
    return {
      ...catalog,
      title: staticPost?.title ?? catalog.title,
    };
  });
}

export function normalizeInternalPath(href: string): string {
  try {
    if (href.startsWith("http")) {
      const url = new URL(href);
      return `${url.pathname.replace(/\/$/, "") || "/"}`;
    }
  } catch {
    // fall through
  }
  const path = href.split(/[?#]/)[0] || "/";
  return path.replace(/\/$/, "") || "/";
}

export function toolHref(toolId: ToolId): string {
  return toolsById[toolId].href;
}
