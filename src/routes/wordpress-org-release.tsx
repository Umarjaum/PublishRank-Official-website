import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, Download, ExternalLink, Github, ShieldAlert } from "lucide-react";
import { PageFrame } from "@/components/site-shell";
import { Button } from "@/components/ui/button";
import { pageSeo } from "@/lib/page-seo";
import {
  SITE_URL,
  PUBLISHRANK_WORDPRESS_PLUGIN_URL,
  PUBLISHRANK_WORDPRESS_SUPPORT_URL,
  REPO_URL,
  RELEASES_URL,
  CURRENT_RELEASE,
  WORDPRESS_RELEASE_TAGS,
} from "@/lib/site";

const launchFeatures: Array<{ title: string; description: string; badge?: string }> = [
  {
    title: "Shorter admin menu and block-editor SEO panel",
    description:
      "The main WordPress screens remain in view while other PublishRank screens sit under a folded More tools group. The block-editor SEO panel fits six tabs on one row and uses a compact score summary.",
    badge: "2.28.0",
  },
  {
    title: "Minor edit for published typo fixes",
    description:
      "A one-save option in the block or Classic Editor keeps the last real modified date. It does not change the publication date, is skipped if headline, date or status changes, and records each use.",
    badge: "2.28.0",
  },
  {
    title: "Read-only SEO fields when a user lacks permission",
    description:
      "The block-editor panel now explains the Edit SEO permission and locks the fields for roles that cannot edit them. The existing server-side permission check remains in force.",
    badge: "2.28.0",
  },
  {
    title: "Package requirements and release test scope",
    description:
      "The package requires WordPress 6.3+ and PHP 7.4+ and lists WordPress 7.1 as tested up to. The supplied status note reports sandbox WordPress 7.2 / PHP 8.4 / SQLite checks; PHP 7.4, MySQL/MariaDB and the owner's live site were not verified.",
    badge: "2.28.0",
  },
  {
    title: "Core asset cache token fix",
    description:
      "When Hide the WordPress version is enabled, core CSS and JavaScript URLs keep an opaque token that changes per core release. This fixes stale cached toolbar CSS and doubled icons after a core update.",
    badge: "2.27.1",
  },
  {
    title: "News sitemap uses original publication dates",
    description:
      "Editing an old article no longer makes it newly eligible; the configurable publication freshness window is preserved.",
    badge: "2.27.0",
  },
  {
    title: "First-party analytics privacy controls",
    description:
      "DNT and GPC are checked on the server, visitor opt-out is available, visitor codes expire after one day, and aggregate retention is configurable.",
    badge: "2.27.0",
  },
  {
    title: "Private editorial REST data",
    description:
      "Protected SEO metadata and focus-keyword data are not exposed to anonymous visitors by default.",
    badge: "2.27.0",
  },
  {
    title: "Sitemap cache and large-site fixes",
    description:
      "Changes to site addresses, permalinks and excluded categories refresh relevant sitemap data; large indexes track shard totals.",
    badge: "2.27.0",
  },
  {
    title: "More informative article scores",
    description:
      "Short content and multiple failed checks receive an explained score ceiling rather than an inflated score.",
    badge: "2.27.0",
  },
  {
    title: "Earlier editor and media improvements",
    description:
      "Earlier releases added the Classic Editor dock, media management, image licence fields and the publishrank/v1 REST API. See their historical changelog entries.",
    badge: "2.26.2",
  },
  {
    title: "Schema Studio and Local SEO",
    description:
      "Earlier 2.26.0 features include reusable Schema.org templates and Local SEO for up to 50 locations; that release has its own report and test scope.",
    badge: "2.26.0",
  },
  {
    title: "Local SEO — 134 selectable business options",
    description:
      "Choose from 134 business options across 14 niches, with type-specific fields and LocalBusiness schema mappings. The options are not 134 independent Schema.org classes.",
  },
  {
    title: "SEO metadata and connected structured data",
    description:
      "Manage titles, descriptions, canonical URLs, robots directives, Open Graph/X metadata, sitemaps and connected JSON-LD for supported content types.",
  },
  {
    title: "Redirects and site maintenance",
    description:
      "Use redirect management, the 404 Monitor and technical SEO checks to review broken paths and maintain site navigation.",
  },
  {
    title: "Publishing and newsroom tools",
    description:
      "Optional editorial workflows support publishing checks, story coordination and newsroom operations alongside general WordPress SEO.",
  },
];

export const Route = createFileRoute("/wordpress-org-release")({
  head: () =>
    pageSeo(
      "/wordpress-org-release",
      `PublishRank SEO ${CURRENT_RELEASE} — WordPress SEO Plugin`,
      `PublishRank is a free WordPress SEO plugin for metadata, XML sitemaps, schema markup, Local SEO, WooCommerce SEO, redirects and publisher tools. Configure search appearance and technical SEO from your WordPress dashboard.`,
      {
        rawTitle: true,
        keywords: WORDPRESS_RELEASE_TAGS.join(", "),
        ogType: "article",
        articleSection: "PublishRank release",
        imageAlt:
          "PublishRank, the free WordPress SEO plugin listed in the WordPress.org directory",
        extraSchema: [
          {
            "@type": "SoftwareApplication",
            "@id": `${SITE_URL}/wordpress-org-release#software`,
            name: "PublishRank SEO for WordPress",
            alternateName: "PublishRank SEO",
            url: `${SITE_URL}/wordpress-org-release`,
            description:
              "PublishRank is a free, open-source WordPress SEO plugin for SEO titles and meta descriptions, XML sitemaps, schema markup, Local SEO, WooCommerce SEO, redirects and publisher workflows.",
            applicationCategory: "SEO",
            operatingSystem: "WordPress",
            isAccessibleForFree: true,
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
              url: PUBLISHRANK_WORDPRESS_PLUGIN_URL,
            },
            featureList: launchFeatures.map((feature) => feature.title),
            sameAs: [PUBLISHRANK_WORDPRESS_PLUGIN_URL, REPO_URL],
          },
        ],
      },
    ),
  component: WordPressOrgRelease,
});

function WordPressOrgRelease() {
  return (
    <PageFrame>
      <article>
        <header className="border-b bg-brand-soft">
          <div className="site-width py-12 md:py-16">
            <p className="text-xs font-extrabold uppercase tracking-wider text-brand">
              Official WordPress.org release · v{CURRENT_RELEASE}
            </p>
            <h1 className="mt-3 max-w-4xl text-4xl font-extrabold leading-tight md:text-5xl">
              Install PublishRank from WordPress.org
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">
              PublishRank is a free, open-source WordPress SEO plugin for businesses, stores,
              service providers, creators and publishers. Manage SEO titles, meta descriptions,
              canonical URLs, structured data, XML sitemaps, Local SEO, WooCommerce SEO and
              redirects from WordPress, with optional tools for editorial teams. Install it from the
              official WordPress.org listing and review compatibility with your theme and other
              plugins before enabling overlapping SEO features.
            </p>
            <p className="mt-3 max-w-3xl text-sm font-semibold text-brand">
              New in {CURRENT_RELEASE}: The Action Centre is directly accessible from the
              PublishRank menu, with clearer navigation on desktop and mobile.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild className="rounded-full">
                <a
                  href={PUBLISHRANK_WORDPRESS_PLUGIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit the WordPress.org listing <ExternalLink aria-hidden="true" />
                </a>
              </Button>
              <Button asChild variant="outline" className="rounded-full">
                <Link to="/download">
                  <Download aria-hidden="true" />
                  Installation options
                </Link>
              </Button>
            </div>
            <a
              href="/changelog"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline"
            >
              Read the release notes <ExternalLink aria-hidden="true" />
            </a>
            <ul aria-label="PublishRank topics" className="mt-7 flex flex-wrap gap-2">
              {WORDPRESS_RELEASE_TAGS.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-brand/20 bg-background px-3 py-1 text-xs font-semibold text-brand"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </header>

        <section className="site-width py-10" aria-labelledby="release-screenshots-title">
          <h2 id="release-screenshots-title" className="text-2xl font-extrabold">
            PublishRank 3.0.0 verified interface evidence
          </h2>
          <p className="mt-2 max-w-3xl leading-relaxed text-muted-foreground">
            These captures document the supplied 3.0.0 verification environment: WordPress 7.2,
            PHP 8.3, SQLite, the default block theme and Chromium. They show demo data, not customer
            or production records.
          </p>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            <figure className="overflow-hidden rounded-xl border bg-card">
              <img
                src="/media/screens/publishrank-3.0.0/admin/publishrank-seo-score.png"
                alt="PublishRank 3.0.0 SEO Score screen in a local test site"
                width={1280}
                height={1800}
                loading="lazy"
                className="h-auto w-full"
              />
              <figcaption className="p-4 text-sm font-semibold">
                SEO score with editorial and technical checks
              </figcaption>
            </figure>
            <figure className="overflow-hidden rounded-xl border bg-card">
              <img
                src="/media/screens/publishrank-3.0.0/admin/publishrank-schema-studio.png"
                alt="PublishRank 3.0.0 Schema Studio screen in a local test site"
                width={1280}
                height={1800}
                loading="lazy"
                className="h-auto w-full"
              />
              <figcaption className="p-4 text-sm font-semibold">
                Schema Studio template and preview tools
              </figcaption>
            </figure>
            <figure className="overflow-hidden rounded-xl border bg-card">
              <img
                src="/media/screens/publishrank-3.0.0/admin/phone-publishrank-seo-dashboard.png"
                alt="PublishRank 3.0.0 dashboard on a phone-sized test viewport"
                width={390}
                height={844}
                loading="lazy"
                className="h-auto w-full"
              />
              <figcaption className="p-4 text-sm font-semibold">
                Responsive dashboard at mobile width
              </figcaption>
            </figure>
          </div>
        </section>

        <div className="site-width grid gap-12 py-12 lg:grid-cols-[minmax(0,2fr)_minmax(260px,1fr)]">
          <div>
            <section aria-labelledby="release-features-title">
              <p className="text-xs font-extrabold uppercase tracking-wider text-brand">
                Built for business, website and publishing workflows
              </p>
              <h2 id="release-features-title" className="mt-2 text-3xl font-extrabold">
                What you can explore in PublishRank
              </h2>
              <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">
                The plugin brings technical SEO and editorial tools together in WordPress. Visit the
                official listing for current feature details, compatibility information and release
                notes.
              </p>
              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                {launchFeatures.map((feature) => (
                  <article key={feature.title} className="rounded-lg border bg-card p-5">
                    <div className="flex items-start gap-3">
                      <Check aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-brand" />
                      <div>
                        <h3 className="font-bold">{feature.title}</h3>
                        {feature.badge && (
                          <span className="mt-2 inline-flex rounded-full bg-brand px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide text-primary-foreground">
                            {feature.badge}
                          </span>
                        )}
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section aria-labelledby="directory-listing-title" className="mt-12">
              <p className="text-xs font-extrabold uppercase tracking-wider text-brand">
                The official directory page
              </p>
              <h2 id="directory-listing-title" className="mt-2 text-2xl font-extrabold">
                A direct place to review and install PublishRank
              </h2>
              <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">
                The WordPress.org listing brings the plugin description, installation instructions,
                support links and development information together. Use that live page to confirm
                the latest release and compatibility details before installing, because plugin
                requirements can change over time.
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <article className="rounded-lg border bg-card p-5">
                  <h3 className="font-bold">Free and open source</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    PublishRank is released under the GPLv2-or-later license. Review the listing and
                    source repository to understand the project before adding it to a site.
                  </p>
                </article>
                <article className="rounded-lg border bg-card p-5">
                  <h3 className="font-bold">Current details stay on WordPress.org</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Version, WordPress and PHP compatibility, release notes, reviews and support
                    information can change. Check the official plugin page for the latest details.
                  </p>
                </article>
                <article className="rounded-lg border bg-card p-5">
                  <h3 className="font-bold">Built for editorial operations</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Alongside metadata, schema and XML sitemaps, the listing describes tools for
                    editorial checks, newsroom coordination, redirects and site maintenance.
                  </p>
                </article>
                <article className="rounded-lg border bg-card p-5">
                  <h3 className="font-bold">A listing is not a ranking promise</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Directory availability makes the plugin discoverable and installable through
                    WordPress. It does not guarantee rankings, crawling, indexing, traffic or search
                    feature inclusion.
                  </p>
                </article>
              </div>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold">
                <a
                  href={PUBLISHRANK_WORDPRESS_SUPPORT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand hover:underline"
                >
                  WordPress.org support forum
                </a>
                <a
                  href={REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand hover:underline"
                >
                  Browse the open-source project
                </a>
              </div>
            </section>

            <section aria-labelledby="install-title" className="mt-12">
              <h2 id="install-title" className="text-2xl font-extrabold">
                How to install from WordPress.org
              </h2>
              <ol className="mt-5 list-decimal space-y-3 pl-5 leading-relaxed text-muted-foreground">
                <li>In your WordPress dashboard, open Plugins → Add New.</li>
                <li>Search for PublishRank and open its official plugin listing.</li>
                <li>Select Install Now, then activate PublishRank from the Plugins screen.</li>
                <li>
                  Complete onboarding and review metadata, schema, sitemap and robots settings.
                </li>
              </ol>
              <a
                href={PUBLISHRANK_WORDPRESS_PLUGIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 font-bold text-brand hover:underline"
              >
                Read the official installation details{" "}
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </a>
            </section>

            <section className="mt-10 rounded-lg border border-brand/20 bg-brand-soft p-6">
              <div className="flex items-start gap-3">
                <ShieldAlert aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-brand" />
                <div>
                  <h2 className="text-lg font-extrabold">Before switching SEO plugins</h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Back up your site, test on staging when possible, and review which plugin owns
                    titles, schema and sitemaps before changing your setup. PublishRank does not
                    guarantee rankings, crawling, indexing, traffic or inclusion in Google News.
                  </p>
                </div>
              </div>
            </section>
          </div>

          <aside className="space-y-5">
            <section className="rounded-lg border bg-card p-6">
              <h2 className="text-xl font-extrabold">Official release links</h2>
              <div className="mt-5 grid gap-4">
                <a
                  href={PUBLISHRANK_WORDPRESS_PLUGIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-semibold text-brand hover:underline"
                >
                  <ExternalLink aria-hidden="true" className="h-4 w-4" /> WordPress.org plugin page
                </a>
                <a
                  href={RELEASES_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-semibold text-brand hover:underline"
                >
                  <Download aria-hidden="true" className="h-4 w-4" /> GitHub releases
                </a>
                <a
                  href={REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-semibold text-brand hover:underline"
                >
                  <Github aria-hidden="true" className="h-4 w-4" /> Browse the source code
                </a>
              </div>
            </section>
            <section className="rounded-lg border bg-card p-6">
              <h2 className="text-xl font-extrabold">Want the ZIP install?</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                The download page explains the GitHub ZIP option and the WordPress dashboard
                installation path.
              </p>
              <Link
                to="/download"
                className="mt-4 inline-flex items-center gap-2 font-bold text-brand hover:underline"
              >
                View installation options <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </section>
          </aside>
        </div>
      </article>
    </PageFrame>
  );
}
