import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Building2,
  Check,
  Code2,
  Download,
  ExternalLink,
  Globe,
  Lock,
  type LucideIcon,
  Newspaper,
  PenTool,
  Search,
  Settings,
  ShieldCheck,
  UserCog,
} from "lucide-react";
import newsroom from "@/assets/publishrank-newsroom.jpg.asset.json";
import editorial from "@/assets/publishrank-writing.jpg.asset.json";
import dev from "@/assets/publishrank-developer.jpg.asset.json";
import { SiteHeader, SiteFooter, SkipLink } from "@/components/site-shell";
import { MotionEnhancer } from "@/components/motion-enhancer";
import { SeoJourneyAnimation } from "@/components/seo-journey-animation";
import { LocalBusinessOverview } from "@/components/feature-catalog-view";
import { pageSeo } from "@/lib/page-seo";
import { isNewYear2027Active, newYear2027CreativeWorkSchema } from "@/lib/new-year-2027";
import {
  CURRENT_RELEASE,
  HOME_SEO_DESCRIPTION,
  PUBLISHRANK_WORDPRESS_PLUGIN_URL,
  SITE_URL,
  WORDPRESS_RELEASE_TAGS,
} from "@/lib/site";
import { Button } from "@/components/ui/button";
import { DownloadLink } from "@/components/download-link";
import { FaqSection, ScreenshotShowcase } from "@/components/showcase";
import { faqSchema, softwareSchema } from "@/lib/showcase-content";

export const Route = createFileRoute("/")({
  head: () => {
    const now = Date.now();
    const seasonal = isNewYear2027Active(now);
    const title = seasonal
      ? "Happy New Year 2027 | PublishRank SEO for WordPress"
      : "Free WordPress SEO Plugin | PublishRank";
    const description = seasonal
      ? "Happy New Year 2027 from PublishRank. Wishing WordPress publishers a year of stronger publishing, clear settings, and reviewable SEO."
      : HOME_SEO_DESCRIPTION;
    const seasonalSchema = newYear2027CreativeWorkSchema(now, {
      siteUrl: SITE_URL,
      siteName: "PublishRank",
      description,
    });

    return pageSeo("/", title, description, {
      rawTitle: true,
      extraSchema: [softwareSchema, faqSchema, ...(seasonalSchema ? [seasonalSchema] : [])],
      keywords: seasonal
        ? "PublishRank SEO, Happy New Year 2027, New Year 2027, WordPress SEO plugin, business SEO, Local SEO, structured data, sitemaps"
        : "free WordPress SEO plugin, Local SEO WordPress plugin, WooCommerce SEO, schema markup, XML sitemap, Google News sitemap, WordPress redirects, PublishRank SEO",
    });
  },
  component: Index,
});

const controlAreas = [
  {
    Icon: Search,
    eyebrow: "Search presentation",
    title: "Set clear rules for public pages.",
    description:
      "Manage titles, descriptions, canonicals, robots directives and social previews from WordPress.",
    points: ["Sitewide defaults", "Per-page controls", "Search and social previews"],
  },
  {
    Icon: Code2,
    eyebrow: "Structured data and discovery",
    title: "Inspect what the site publishes.",
    description:
      "Connect schema entities and maintain XML, News, image and video sitemap output with diagnostics.",
    points: ["Connected JSON-LD", "XML and News sitemaps", "Schema and sitemap checks"],
  },
  {
    Icon: Building2,
    eyebrow: "Business visibility",
    title: "Represent services and locations accurately.",
    description:
      "Choose from 134 Local SEO business profiles across 14 niches, with fields shaped around each type.",
    points: ["Service areas and locations", "Hours and services", "WooCommerce SEO"],
  },
  {
    Icon: UserCog,
    eyebrow: "Publishing and site operations",
    title: "Give teams tools they can review.",
    description:
      "Support editorial workflows with role-aware controls, redirects, site diagnostics and optional site protection.",
    points: ["Newsroom workflows", "Access and security tools", "Redirects and 404 monitoring"],
  },
] as const;

const operatingSteps = [
  {
    number: "01",
    Icon: UserCog,
    title: "Assign ownership",
    text: "Decide which plugin manages titles, canonicals, schema and sitemaps before changing output.",
  },
  {
    number: "02",
    Icon: Settings,
    title: "Configure the site",
    text: "Set business identity, page defaults, locations, services and the WordPress features your team uses.",
  },
  {
    number: "03",
    Icon: Search,
    title: "Review representative pages",
    text: "Check rendered metadata, structured data, social previews and sitemap entries on staging.",
  },
  {
    number: "04",
    Icon: ShieldCheck,
    title: "Maintain the system",
    text: "Keep settings, redirects and business details aligned as content and WordPress change.",
  },
] as const;

const audiences = [
  [
    "/media/screens/publishrank-2.26.0/publishrank-local-seo.jpg",
    Building2,
    "Businesses and local organizations",
    "Build a detailed local business profile with service areas, hours, industry-specific fields and schema options.",
    "Businesses",
  ],
  [
    newsroom.url,
    Newspaper,
    "Newsrooms",
    "Manage article SEO, News sitemaps and editorial workflows when publishing teams need them.",
    "Newsrooms",
  ],
  [
    editorial.url,
    PenTool,
    "Creators and publishers",
    "Improve the technical presentation of articles, resources and content libraries.",
    "Creators",
  ],
  [
    dev.url,
    Code2,
    "Developers and technical teams",
    "Inspect WordPress output and work with structured data, redirects and technical controls.",
    "Developers",
  ],
] as const;

const trustItems: { Icon: LucideIcon; label: string }[] = [
  { Icon: Globe, label: "GPLv2+ open-source plugin" },
  { Icon: Building2, label: "Local SEO for 134 business profiles" },
  { Icon: Lock, label: "Access and site-protection controls" },
  { Icon: BarChart3, label: "Search tools without ranking guarantees" },
];

const overviewModules: { Icon: LucideIcon; label: string; detail: string }[] = [
  { Icon: Search, label: "Metadata", detail: "Titles · canonicals" },
  { Icon: Code2, label: "Structured data", detail: "Schema · previews" },
  { Icon: Globe, label: "Discovery", detail: "XML · News sitemaps" },
  { Icon: Building2, label: "Local SEO", detail: "Profiles · services" },
];

function Index() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <MotionEnhancer />
      <SkipLink />

      <section className="home-hero aurora" data-gsap-reveal>
        <SiteHeader />
        <div className="home-hero__inner relative z-10 mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(340px,0.95fr)] lg:pb-20">
          <div>
            <p className="mb-3 text-sm font-extrabold tracking-[0.12em] text-brand">
              OPEN-SOURCE WORDPRESS SEO &amp; PUBLISHING OPERATIONS
            </p>
            <Link
              to="/changelog"
              className="mb-5 inline-flex min-h-10 items-center gap-2 rounded-full border border-brand/20 bg-background/70 px-4 py-2 text-xs font-extrabold uppercase tracking-wide text-brand backdrop-blur transition hover:bg-background"
            >
              <span className="h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              PublishRank {CURRENT_RELEASE} · Release details
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.04] tracking-tight md:text-6xl">
              A clearer WordPress SEO workflow for the people who publish.
              <span className="text-gradient mt-3 block">
                Controls you can inspect. Output you can review.
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              PublishRank brings metadata, structured data, XML and News sitemaps, Local and
              WooCommerce SEO, redirects and editorial tools into the WordPress workflow. Use the
              controls your site needs, then review the output yourself. Free and open source.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <DownloadLink className="flex min-h-12 items-center gap-3 rounded-full bg-brand px-6 py-3 text-primary-foreground shadow-[var(--shadow-card)] transition hover:bg-brand-deep">
                <Download className="h-5 w-5" aria-hidden="true" />
                <span className="leading-tight">
                  <span className="block font-bold">Get the free plugin</span>
                  <span className="text-xs opacity-85">
                    Free and open source · v{CURRENT_RELEASE}
                  </span>
                </span>
              </DownloadLink>
              <Button variant="outline" asChild className="min-h-12 rounded-full border-brand px-6">
                <Link to="/features">
                  <BookOpen className="text-brand" aria-hidden="true" />
                  Explore the capabilities
                </Link>
              </Button>
            </div>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-muted-foreground">
              <a
                href={PUBLISHRANK_WORDPRESS_PLUGIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-2 text-brand underline underline-offset-4"
              >
                Install through WordPress.org
                <ExternalLink aria-hidden="true" className="h-4 w-4" />
              </a>
              <Link
                to="/enterprise"
                className="inline-flex min-h-10 items-center gap-2 hover:text-brand"
              >
                Explore the team workflow
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              WordPress 6.3+ · PHP 7.4+. Search engines determine crawling, indexing and rankings.
            </p>
          </div>

          <aside
            className="console-card home-preview"
            aria-label="Illustrative PublishRank product overview"
          >
            <div className="console-bar">
              <span className="console-dot" aria-hidden="true" />
              <span className="console-dot" aria-hidden="true" />
              <span className="console-dot" aria-hidden="true" />
              <span className="ml-2 font-semibold">PublishRank · Product overview</span>
              <span className="ml-auto rounded-full border border-current/20 px-2 py-0.5">
                Example
              </span>
            </div>
            <div className="p-5 md:p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="console-muted text-[11px] font-bold uppercase tracking-[0.16em]">
                    A site-specific overview
                  </p>
                  <p className="mt-1 text-2xl font-extrabold">Review the essentials.</p>
                </div>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand text-primary-foreground">
                  <Globe className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                {overviewModules.map(({ Icon, label, detail }) => (
                  <div
                    key={label}
                    className="home-preview__module rounded-xl border border-current/10 p-3"
                  >
                    <Icon className="h-4 w-4 text-brand" aria-hidden="true" />
                    <p className="mt-3 text-sm font-bold">{label}</p>
                    <p className="console-muted mt-1 text-[11px]">{detail}</p>
                  </div>
                ))}
              </div>
              <p className="console-muted mt-4 text-[11px]">
                Illustrative overview only. Your WordPress site and settings determine what appears.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <main id="main-content" className="mx-auto max-w-6xl px-5">
        <section
          aria-label="PublishRank product snapshot"
          className="grid gap-3 py-10 sm:grid-cols-2 lg:grid-cols-4"
        >
          {[
            ["GPLv2+", "Free and open source"],
            ["134", "Local SEO profiles across 14 niches"],
            [`v${CURRENT_RELEASE}`, "Current release"],
            ["WordPress", "Native plugin"],
          ].map(([value, label]) => (
            <div
              key={label}
              className="rounded-xl border bg-card px-5 py-4 shadow-[var(--shadow-card)]"
            >
              <p className="text-xl font-extrabold text-brand">{value}</p>
              <p className="mt-1 text-sm text-muted-foreground">{label}</p>
            </div>
          ))}
        </section>

        <section aria-labelledby="controls-title" className="py-12 md:py-16">
          <div className="max-w-3xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-brand">
              Product control areas
            </p>
            <h2 id="controls-title" className="mt-2 text-3xl font-extrabold md:text-4xl">
              One place to manage the parts of WordPress SEO your team owns.
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Keep sitewide configuration, page-level output and operational checks visible to the
              people who maintain the website.
            </p>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2" data-gsap-stagger>
            {controlAreas.map(({ Icon, eyebrow, title, description, points }) => (
              <article key={eyebrow} className="spotlight flex h-full flex-col p-6 md:p-7">
                <span className="icon-tile">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="mt-5 text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
                  {eyebrow}
                </p>
                <h3 className="mt-2 text-xl font-bold">{title}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{description}</p>
                <ul className="mt-5 grid gap-2 border-t pt-4 text-sm text-muted-foreground sm:grid-cols-2">
                  {points.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <ul aria-label="Product coverage" className="mt-6 flex flex-wrap gap-2">
            {WORDPRESS_RELEASE_TAGS.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-brand/20 bg-brand-soft px-3 py-1 text-xs font-semibold text-brand"
              >
                {tag}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="seo-journey-title" className="py-10 md:py-14">
          <div className="mb-7 max-w-3xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-brand">
              How search visibility works
            </p>
            <h2 id="seo-journey-title" className="mt-2 text-3xl font-extrabold md:text-4xl">
              See the signals. Search engines choose the outcome.
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Follow an illustrative path from discoverable URLs to page metadata and search
              presentation. PublishRank helps configure on-site signals; search engines decide what
              to crawl, index and show.
            </p>
          </div>
          <SeoJourneyAnimation />
        </section>

        <section aria-labelledby="operating-model-title" className="border-y py-12 md:py-16">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-brand">
                A repeatable operating model
              </p>
              <h2 id="operating-model-title" className="mt-2 text-3xl font-extrabold md:text-4xl">
                Make each change reviewable before it reaches production.
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Start with clear ownership, validate representative pages on staging, and keep a
                record of how your site handles search output.
              </p>
              <Link
                to="/enterprise"
                className="mt-5 inline-flex min-h-11 items-center gap-2 font-bold text-brand underline underline-offset-4"
              >
                Explore the enterprise publishing guide
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
            <ol className="grid gap-3 sm:grid-cols-2">
              {operatingSteps.map(({ number, Icon, title, text }) => (
                <li
                  key={number}
                  className="rounded-xl border bg-card p-5 shadow-[var(--shadow-card)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm font-bold text-brand">{number}</span>
                    <Icon className="h-5 w-5 text-brand" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-bold">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <LocalBusinessOverview />

        <section id="audiences" aria-labelledby="audiences-title" className="py-12 md:py-16">
          <div className="flex items-center gap-6">
            <span className="h-px flex-1 bg-brand/50" aria-hidden="true" />
            <h2 id="audiences-title" className="text-center text-2xl font-extrabold md:text-3xl">
              Built for business and publishing teams.
            </h2>
            <span className="h-px flex-1 bg-brand/50" aria-hidden="true" />
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {audiences.map(([img, Icon, title, text, cta]) => (
              <article
                key={title}
                className="overflow-hidden rounded-xl border bg-card shadow-[var(--shadow-card)] transition duration-200 hover:-translate-y-1 hover:shadow-[var(--shadow-window)]"
              >
                <img src={img} alt="" loading="lazy" className="h-36 w-full object-cover" />
                <div className="flex gap-3 p-5">
                  <Icon className="h-7 w-7 shrink-0 text-brand" aria-hidden="true" />
                  <div>
                    <h3 className="font-bold">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
                    <Link
                      to={cta === "Developers" ? "/documentation" : "/features"}
                      className="mt-3 inline-flex min-h-10 items-center gap-1 text-sm font-semibold text-brand underline underline-offset-4"
                    >
                      Explore for {cta}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="release-title" className="py-12 md:py-16">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-brand">
                Release {CURRENT_RELEASE}
              </p>
              <h2 id="release-title" className="mt-2 text-3xl font-extrabold md:text-4xl">
                Release notes that state the change and the test scope.
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                The current release adds one-save Minor edit for typo fixes on published posts,
                shortens the admin menu and editor panel, and clarifies read-only behavior for users
                without Edit SEO permission. Package metadata lists WordPress 6.3+, PHP 7.4+ and
                tested up to WordPress 7.1. The supplied status note reports targeted sandbox checks
                on WordPress 7.2 / PHP 8.4 / SQLite; PHP 7.4, MySQL/MariaDB and the owner's live
                site were not verified.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  to="/changelog"
                  className="inline-flex min-h-11 items-center gap-2 font-bold text-brand underline underline-offset-4"
                >
                  Read the full changelog <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href="/reports/publishrank-2.28.0-release-report.md"
                  className="inline-flex min-h-11 items-center gap-2 font-bold text-brand underline underline-offset-4"
                >
                  Package report <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <article className="rounded-xl border bg-card p-6 shadow-[var(--shadow-card)]">
                <Code2 className="h-6 w-6 text-brand" aria-hidden="true" />
                <h3 className="mt-4 text-lg font-bold">Minor edit</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  One save can correct a typo on a published post without moving its modified date.
                  Headline, date and status changes bypass the option.
                </p>
              </article>
              <article className="rounded-xl border bg-card p-6 shadow-[var(--shadow-card)]">
                <ShieldCheck className="h-6 w-6 text-brand" aria-hidden="true" />
                <h3 className="mt-4 text-lg font-bold">Permission-aware editor</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Users without Edit SEO permission see read-only fields in the block-editor panel
                  and an explanation of the required capability.
                </p>
              </article>
              <article className="rounded-xl border bg-card p-6 shadow-[var(--shadow-card)]">
                <ShieldCheck className="h-6 w-6 text-brand" aria-hidden="true" />
                <h3 className="mt-4 text-lg font-bold">Package requirements</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  WordPress 6.3+, PHP 7.4+, and tested up to WordPress 7.1. The supplied 7.2 sandbox
                  run is release-specific; PHP 7.4, MySQL/MariaDB and the owner's live site were not
                  verified.
                </p>
              </article>
            </div>
          </div>
          <div className="mt-8 rounded-xl border bg-muted/30 p-5 md:p-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="font-bold">
                  Install from the official directory or review the package first.
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Free and open source · WordPress 6.3+ · PHP 7.4+
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button asChild className="rounded-full">
                  <a
                    href={PUBLISHRANK_WORDPRESS_PLUGIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WordPress.org <ExternalLink aria-hidden="true" />
                  </a>
                </Button>
                <Button asChild variant="outline" className="rounded-full">
                  <Link to="/wordpress-org-release">
                    Release details <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="screenshots-title" className="py-8 md:py-12">
          <div className="mb-6 max-w-3xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-brand">
              Product interface
            </p>
            <h2 id="screenshots-title" className="mt-2 text-3xl font-extrabold">
              See how the controls fit together.
            </h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Review product screens for search previews, schema, sitemaps and editorial workflows.
            </p>
          </div>
          <ScreenshotShowcase />
        </section>

        <section
          className="my-10 rounded-xl bg-brand-soft p-6 md:p-8"
          aria-labelledby="trust-title"
        >
          <div className="grid gap-6 lg:grid-cols-[0.7fr_1.3fr] lg:items-center">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-brand">
                Product principles
              </p>
              <h2 id="trust-title" className="mt-2 text-2xl font-extrabold">
                Tools that keep decisions visible.
              </h2>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {trustItems.map(({ Icon, label }) => (
                <li
                  key={label}
                  className="flex items-center gap-3 rounded-lg border border-brand/10 bg-background/70 p-4"
                >
                  <Icon className="h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
                  <span className="text-sm font-semibold">{label}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="py-10 md:py-14">
          <FaqSection />
        </section>
      </main>

      <section className="text-primary-foreground" style={{ background: "var(--gradient-cta)" }}>
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-12 md:grid-cols-[1.6fr_1fr_auto]">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] opacity-80">
              Start with one site
            </p>
            <h2 className="mt-3 text-3xl font-extrabold">
              A clearer operating foundation for WordPress.
            </h2>
            <p className="mt-2 text-lg">
              Install PublishRank {CURRENT_RELEASE} and review the controls that fit your team.
            </p>
            <div className="mt-6">
              <DownloadLink className="inline-flex min-h-12 items-center gap-3 rounded-full bg-background px-7 py-3 font-bold text-ink shadow-[var(--shadow-card)] transition hover:-translate-y-0.5">
                <Download className="h-5 w-5 text-brand" aria-hidden="true" /> Download PublishRank
              </DownloadLink>
              <p className="mt-2 pl-9 text-xs text-primary-foreground/80">
                Free and open source · WordPress plugin
              </p>
            </div>
          </div>
          <ul className="space-y-3">
            {[
              "SEO and structured data",
              "Local and WooCommerce SEO",
              "Publishing and technical operations",
            ].map((text) => (
              <li key={text} className="flex items-center gap-3 font-semibold">
                <Check className="h-4 w-4" aria-hidden="true" /> {text}
              </li>
            ))}
          </ul>
          <BarChart3 className="hidden h-28 w-28 opacity-60 md:block" aria-hidden="true" />
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
