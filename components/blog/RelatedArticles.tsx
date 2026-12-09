import Link from "next/link";
import { getBlogRelatedBlogLinks } from "@/lib/internal-linking";

export function RelatedArticles({
  slug,
  excludeHrefs = [],
}: {
  slug: string;
  excludeHrefs?: string[];
}) {
  const articles = getBlogRelatedBlogLinks(slug, excludeHrefs);
  if (!articles.length) return null;

  return (
    <section className="mt-12" aria-labelledby="related-articles-heading">
      <h2
        id="related-articles-heading"
        className="font-display text-xl font-bold text-[var(--ink)]"
      >
        Related articles
      </h2>
      <p className="mt-1 text-sm text-[var(--ink-muted)]">
        Continue with these closely related PDF guides.
      </p>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {articles.map((article) => (
          <li key={article.slug}>
            <Link
              href={article.href}
              className="block rounded-2xl border border-[var(--line)] bg-white px-4 py-3 transition hover:-translate-y-0.5 hover:border-[var(--brand)] hover:shadow-[var(--shadow)]"
            >
              <span className="font-semibold text-[var(--ink)]">
                {article.anchor}
              </span>
              <span className="mt-1 block text-sm text-[var(--ink-muted)]">
                {article.title}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
