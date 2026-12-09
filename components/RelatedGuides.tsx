import Link from "next/link";
import type { ToolId } from "@/lib/tools";
import { getToolRelatedBlogLinks } from "@/lib/internal-linking";

export function RelatedGuides({ toolId }: { toolId: ToolId }) {
  const guides = getToolRelatedBlogLinks(toolId);
  if (!guides.length) return null;

  return (
    <section className="mt-10" aria-labelledby="related-guides-heading">
      <h2
        id="related-guides-heading"
        className="font-display text-xl font-bold text-[var(--ink)]"
      >
        Related PDF guides
      </h2>
      <p className="mt-1 text-sm text-[var(--ink-muted)]">
        Step-by-step articles that pair with this tool.
      </p>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {guides.map((guide) => (
          <li key={guide.slug}>
            <Link
              href={guide.href}
              className="block rounded-2xl border border-[var(--line)] bg-white px-4 py-3 transition hover:-translate-y-0.5 hover:border-[var(--brand)] hover:shadow-[var(--shadow)]"
            >
              <span className="font-semibold text-[var(--ink)]">
                {guide.anchor}
              </span>
              <span className="mt-1 block text-sm text-[var(--ink-muted)]">
                {guide.title}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
