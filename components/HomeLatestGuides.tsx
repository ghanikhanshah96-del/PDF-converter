import Link from "next/link";
import { getHomepageLatestGuides } from "@/lib/internal-linking";

export function HomeLatestGuides() {
  const guides = getHomepageLatestGuides();
  if (!guides.length) return null;

  return (
    <section className="bg-[var(--bg-a)] py-12 sm:py-16" aria-labelledby="latest-guides-heading">
      <div className="site-container">
        <div className="mx-auto max-w-3xl text-center">
          <h2
            id="latest-guides-heading"
            className="font-display text-2xl font-semibold text-[var(--ink)] sm:text-3xl"
          >
            Latest PDF guides
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
            Practical walkthroughs for compression, conversion, and everyday PDF
            tasks.
          </p>
        </div>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {guides.map((guide) => (
            <li key={guide.slug}>
              <Link
                href={guide.href}
                className="flex h-full flex-col rounded-xl border border-[var(--line)] bg-white p-5 transition hover:border-[var(--brand)] hover:shadow-[var(--shadow)]"
              >
                <span className="font-display text-lg font-semibold text-[var(--ink)]">
                  {guide.title}
                </span>
                <span className="mt-3 text-sm font-semibold text-[var(--brand)]">
                  {guide.anchor} →
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-center">
          <Link
            href="/blog"
            className="text-sm font-semibold text-[var(--brand)] underline underline-offset-4"
          >
            Browse all PDF guides
          </Link>
        </p>
      </div>
    </section>
  );
}
