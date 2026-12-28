import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Scale } from "lucide-react";
import { PageFrame, PageCta } from "@/components/site-shell";
import { ComparisonExperience } from "@/components/comparison-table";
import { publisherPages } from "@/lib/publisher-content";
import { pageSeo } from "@/lib/page-seo";

export const Route = createFileRoute("/comparisons")({
  head: () =>
    pageSeo(
      "/comparisons",
      "PublishRank vs Yoast SEO, Rank Math, SEOPress & AIOSEO",
      publisherPages.comparisons.description,
      {
        keywords:
          "PublishRank vs Yoast SEO, PublishRank vs Rank Math, PublishRank vs SEOPress, PublishRank vs All in One SEO, WordPress SEO plugin comparison, free SEO plugin, newsroom SEO, Local SEO plugin",
      },
    ),
  component: ComparisonsPage,
});

function ComparisonsPage() {
  const page = publisherPages.comparisons;

  return (
    <PageFrame showBreadcrumbs={false}>
      <section
        className="publisher-hero relative isolate overflow-hidden border-b"
        aria-labelledby="page-title"
        data-gsap-reveal
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-32 -z-10 h-96 w-96 rounded-full bg-brand/15 blur-3xl"
        />
        <div className="site-width py-8 md:py-12 lg:py-16">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
              <li>
                <Link to="/" className="hover:text-brand">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-semibold text-foreground">
                {page.eyebrow}
              </li>
            </ol>
          </nav>

          <div className="mt-7 flex items-center gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-background text-brand shadow-[var(--shadow-card)]">
              <Scale aria-hidden="true" className="h-5 w-5" />
            </span>
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
              {page.eyebrow}
            </p>
          </div>

          <h1
            id="page-title"
            className="mt-4 max-w-4xl text-4xl font-extrabold leading-[1.08] tracking-tight md:text-5xl lg:text-6xl"
          >
            {page.title}
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            {page.intro}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#core-seo"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-brand px-6 py-3 font-bold text-primary-foreground shadow-[var(--shadow-card)] transition hover:bg-brand-deep"
            >
              Jump to the comparison tables
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              to="/features"
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-brand px-6 py-3 font-bold text-brand transition hover:bg-brand-soft"
            >
              Explore features first
            </Link>
          </div>

          <div className="mt-8 grid gap-3 md:grid-cols-3">
            <article className="rounded-2xl border bg-background/85 p-4 shadow-[var(--shadow-card)] md:p-5">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-brand">
                Best for
              </p>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                Teams evaluating or migrating WordPress SEO plugins — especially newsrooms, local
                businesses and stores.
              </p>
            </article>
            <article className="rounded-2xl border bg-background/85 p-4 shadow-[var(--shadow-card)] md:p-5">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-brand">
                Suggested path
              </p>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                Read the verdict, scan the five tables, then test the same stories on staging
                before you decide.
              </p>
            </article>
            <article className="rounded-2xl border bg-background/85 p-4 shadow-[var(--shadow-card)] md:p-5">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-brand">
                You will leave with
              </p>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                A fair, evidence-based shortlist — and a safe migration plan if PublishRank wins.
              </p>
            </article>
          </div>
        </div>
      </section>

      <ComparisonExperience />
      <PageCta />
    </PageFrame>
  );
}
