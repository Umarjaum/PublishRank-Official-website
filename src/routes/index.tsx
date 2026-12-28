import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Building2,
  CalendarDays,
  Check,
  Code2,
  Compass,
  Download,
  ExternalLink,
  Gauge,
  Globe,
  Languages,
  LayoutGrid,
  Lock,
  Map,
  MousePointerClick,
  Newspaper,
  Play,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
  UserCog,
  Wand2,
  Wrench,
} from "lucide-react";
import { SiteHeader, SiteFooter, SkipLink } from "@/components/site-shell";
import { MotionEnhancer } from "@/components/motion-enhancer";
import { NewYear2027HomeBanner } from "@/components/NewYear2027Theme";
import { SeoJourneyAnimation } from "@/components/seo-journey-animation";
import { LocalBusinessOverview } from "@/components/feature-catalog-view";
import { pageSeo } from "@/lib/page-seo";
import {
  isNewYear2027Active,
  newYear2027CreativeWorkSchema,
  newYear2027EventSchema,
} from "@/lib/new-year-2027";
import { DEMO_VIDEO_320 } from "@/lib/promo-video";
import { latestRelease } from "@/lib/releases";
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
      ? "Happy New Year 2027 from PublishRank. Start the year with Smart Coach, Schema Studio, a 12-step Setup Wizard and automatic year updates in the free WordPress SEO plugin."
      : HOME_SEO_DESCRIPTION;
    const seasonalSchema = newYear2027CreativeWorkSchema(now, {
      siteUrl: SITE_URL,
      siteName: "PublishRank",
      description,
    });
    const seasonalEventSchema = newYear2027EventSchema(now, {
      siteUrl: SITE_URL,
      siteName: "PublishRank",
      description,
    });
    const demoSchema = {
      "@type": "VideoObject",
      "@id": `${SITE_URL}/#demo-320`,
      name: DEMO_VIDEO_320.title,
      description: DEMO_VIDEO_320.description,
      thumbnailUrl: `${SITE_URL}${DEMO_VIDEO_320.thumbnailPath}`,
      uploadDate: DEMO_VIDEO_320.uploadDate,
      duration: DEMO_VIDEO_320.durationIso,
      contentUrl: `${SITE_URL}${DEMO_VIDEO_320.filePath}`,
      inLanguage: "en",
    };

    return pageSeo("/", title, description, {
      rawTitle: true,
      extraSchema: [
        softwareSchema,
        faqSchema,
        demoSchema,
        ...(seasonalSchema ? [seasonalSchema] : []),
        ...(seasonalEventSchema ? [seasonalEventSchema] : []),
      ],
      keywords: seasonal
        ? "PublishRank SEO, Happy New Year 2027, New Year 2027, WordPress SEO plugin, Smart Coach, Schema Studio, Setup Wizard, business SEO, Local SEO, structured data, sitemaps"
        : "free WordPress SEO plugin, Local SEO WordPress plugin, WooCommerce SEO, schema markup, XML sitemap, Google News sitemap, WordPress redirects, Smart Coach, PublishRank SEO",
    });
  },
  component: Index,
});

/*
 * Homepage sequence (one story, top to bottom):
 *  1 Hero — what it is + download
 *  2 New Year 2027 — seasonal celebration (when active)
 *  3 Start exploring — landing hub to every major page
 *  4 Watch the 3.2.0 demo — video
 *  5 What's new in 3.2.0 — current release highlights
 *  6 Core capabilities — the four control areas
 *  7 How search visibility works — journey animation
 *  8 How to use it — 4-step operating model
 *  9 Local SEO — 134 business profiles
 * 10 Who it's for — audiences
 * 11 Screenshots — product interface
 * 12 FAQ
 * 13 Keep exploring — choose your next page
 * 14 Download CTA
 */

const whatsNew320: { Icon: LucideIcon; title: string; text: string }[] = [
  {
    Icon: Sparkles,
    title: "Smart Coach in the editor",
    text: "What a searcher most likely wants for your focus keyword, whether the article delivers it, a headline check, and next steps most important first. It runs on your own site — no text is sent anywhere and no account is needed.",
  },
  {
    Icon: Code2,
    title: "Schema Studio, rebuilt",
    text: "Simple and Advanced modes, 75 ready-made templates in 19 categories, and a type chooser listing every Schema.org type (1,016 types, 1,624 properties). Previews use a real page, and your headline reaches the live page instead of “Sample”.",
  },
  {
    Icon: Wand2,
    title: "12-step Setup Wizard",
    text: "Publisher, details, site type, social, search appearance, sitemaps, schema, technical SEO, local, security and review — with validation, Back, Skip, Save & exit and revisiting. Recommended settings apply only if you tick the box.",
  },
  {
    Icon: CalendarDays,
    title: "Automatic year for 2027",
    text: "Copyright notices and year tokens follow the current year automatically, so your footer and notices roll into 2027 on their own. Publication years and historical dates are never changed, and it can be switched off.",
  },
  {
    Icon: Languages,
    title: "14 languages, right-to-left ready",
    text: "Starter translations for Arabic, Persian, Hindi, Bengali, Chinese, Japanese, Korean, Russian, French, German, Spanish and Portuguese, plus Urdu. Arabic and Urdu layouts are checked right-to-left; Schema.org type names stay untranslated so search engines still read them.",
  },
  {
    Icon: ShieldCheck,
    title: "Site Navigation names fixed",
    text: "Names you type for pages now appear in the preview and in published structured data instead of being replaced by “Sample”, with drag-and-drop ordering, custom links and a follow-a-WordPress-menu option.",
  },
];

const controlAreas = [
  {
    Icon: Search,
    eyebrow: "Step 1 · Search presentation",
    title: "Set clear rules for public pages.",
    description:
      "Manage titles, descriptions, canonicals, robots directives and social previews from WordPress.",
    points: ["Sitewide defaults", "Per-page controls", "Search and social previews"],
  },
  {
    Icon: Code2,
    eyebrow: "Step 2 · Structured data and discovery",
    title: "Inspect what the site publishes.",
    description:
      "Connect schema entities and maintain XML, News, image and video sitemap output with diagnostics.",
    points: ["Connected JSON-LD", "XML and News sitemaps", "Schema and sitemap checks"],
  },
  {
    Icon: Building2,
    eyebrow: "Step 3 · Business visibility",
    title: "Represent services and locations accurately.",
    description:
      "Choose from 134 Local SEO business profiles across 14 niches, with fields shaped around each type.",
    points: ["Service areas and locations", "Hours and services", "WooCommerce SEO"],
  },
  {
    Icon: UserCog,
    eyebrow: "Step 4 · Publishing and operations",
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
    text: "Run the 12-step Setup Wizard: set business identity, page defaults, locations, services and the features your team uses.",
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
    text: "Keep settings, redirects and business details aligned as content and WordPress change. Automatic year keeps notices current.",
  },
] as const;

const audiences = [
  {
    Icon: Building2,
    title: "Businesses and local organizations",
    text: "Build a detailed local business profile with service areas, hours, industry-specific fields and schema options.",
    cta: "Explore for businesses",
    to: "/features" as const,
  },
  {
    Icon: Newspaper,
    title: "Newsrooms",
    text: "Manage article SEO, News sitemaps and editorial workflows when publishing teams need them.",
    cta: "Explore for newsrooms",
    to: "/features" as const,
  },
  {
    Icon: Gauge,
    title: "Creators and publishers",
    text: "Improve the technical presentation of articles, resources and content libraries with the editor Smart Coach.",
    cta: "Explore for creators",
    to: "/features" as const,
  },
  {
    Icon: Code2,
    title: "Developers and technical teams",
    text: "Inspect WordPress output and work with structured data, redirects and technical controls.",
    cta: "Read the documentation",
    to: "/documentation" as const,
  },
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

const exploreDestinations: {
  Icon: LucideIcon;
  eyebrow: string;
  title: string;
  text: string;
  cta: string;
  to: "/features" | "/video" | "/install" | "/documentation" | "/changelog" | "/download";
}[] = [
  {
    Icon: LayoutGrid,
    eyebrow: "See what it does",
    title: "Explore features",
    text: "Sitewide SEO, Local SEO for 134 business types, schema, sitemaps and newsroom tools — all in one catalogue.",
    cta: "Browse features",
    to: "/features",
  },
  {
    Icon: Play,
    eyebrow: "Watch it work",
    title: "Watch the demo",
    text: "The 7m 45s captioned 3.2.0 tour: Setup Wizard, Smart Coach, Schema Studio and the Arabic right-to-left screens.",
    cta: "Watch videos",
    to: "/video",
  },
  {
    Icon: MousePointerClick,
    eyebrow: "Install it yourself",
    title: "Install guide",
    text: "Step-by-step screenshots from ZIP upload to activation, plus what to check on a staging copy first.",
    cta: "Follow the guide",
    to: "/install",
  },
  {
    Icon: BookOpen,
    eyebrow: "Learn the workflow",
    title: "Documentation",
    text: "The setup and editorial handbook: ownership, metadata, schema, sitemaps and maintenance in order.",
    cta: "Read the handbook",
    to: "/documentation",
  },
  {
    Icon: Sparkles,
    eyebrow: "Latest release",
    title: "What's new",
    text: "Release notes for every version, newest first — Smart Coach, the Sample-name fix and automatic year included.",
    cta: "See the changelog",
    to: "/changelog",
  },
  {
    Icon: Download,
    eyebrow: "Get the plugin",
    title: "Download PublishRank",
    text: `Free and open source, WordPress 6.3+ and PHP 7.4+. Get v${CURRENT_RELEASE} or install it from WordPress.org.`,
    cta: "Download now",
    to: "/download",
  },
];

const keepExploringPaths: {
  Icon: LucideIcon;
  title: string;
  text: string;
  cta: string;
  to:
    | "/comparisons"
    | "/resources"
    | "/news"
    | "/enterprise"
    | "/support"
    | "/contact"
    | "/about"
    | "/wordpress-org-release";
}[] = [
  {
    Icon: Compass,
    title: "Compare plugins",
    text: "Evaluate PublishRank against your workflow, business type and editorial needs before you switch.",
    cta: "Compare",
    to: "/comparisons",
  },
  {
    Icon: Map,
    title: "Publisher resources",
    text: "Practical guidance on news SEO, archive health and keeping published output reviewable.",
    cta: "Read resources",
    to: "/resources",
  },
  {
    Icon: Newspaper,
    title: "Newsroom",
    text: "Product thinking, technical notes and publishing strategy from the team behind the plugin.",
    cta: "Read articles",
    to: "/news",
  },
  {
    Icon: Building2,
    title: "Enterprise publishing",
    text: "Governance, scale and SEO operations for larger teams and multi-site publishers.",
    cta: "For larger teams",
    to: "/enterprise",
  },
  {
    Icon: Wrench,
    title: "Support & troubleshooting",
    text: "Checks for metadata, sitemaps, schema and duplicate output when something looks wrong.",
    cta: "Get help",
    to: "/support",
  },
  {
    Icon: Globe,
    title: "Official WordPress.org release",
    text: "See the official listing, screenshots and installation options in the WordPress directory.",
    cta: "View the listing",
    to: "/wordpress-org-release",
  },
];

function Index() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <MotionEnhancer />
      <SkipLink />

      {/* 1 · Hero */}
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
                <Link to="/video">
                  <Play className="text-brand" aria-hidden="true" />
                  Watch the {CURRENT_RELEASE} demo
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
                href="#explore"
                className="inline-flex min-h-10 items-center gap-2 hover:text-brand"
              >
                Start exploring PublishRank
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

      {/* 2 · New Year 2027 celebration (shown during the seasonal window) */}
      <NewYear2027HomeBanner />

      <main id="main-content" className="mx-auto max-w-6xl px-5">
        {/* 2 · Start exploring — landing hub */}
        <section id="explore" aria-labelledby="explore-title" className="scroll-mt-24 py-10 md:py-14">
          <div className="max-w-3xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-brand">
              Start exploring
            </p>
            <h2 id="explore-title" className="mt-2 text-3xl font-extrabold md:text-4xl">
              Where would you like to go next?
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              New here? Pick a door. See what PublishRank does, watch it working, install it step by
              step, or jump straight to the download — every major page is one click from this
              homepage.
            </p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {exploreDestinations.map(({ Icon, eyebrow, title, text, cta, to }) => (
              <article
                key={title}
                className="flex h-full flex-col rounded-xl border bg-card p-6 shadow-[var(--shadow-card)] transition duration-200 hover:-translate-y-1 hover:border-brand/40 hover:shadow-[var(--shadow-window)]"
              >
                <span className="icon-tile">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="mt-5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-brand">
                  {eyebrow}
                </p>
                <h3 className="mt-1 text-lg font-bold">{title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{text}</p>
                <Link
                  to={to}
                  className="mt-4 inline-flex min-h-10 items-center gap-1 text-sm font-semibold text-brand underline underline-offset-4"
                >
                  {cta}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
          <p className="mt-5 text-sm text-muted-foreground">
            Prefer to keep reading this page?{" "}
            <a href="#demo-title" className="font-bold text-brand underline underline-offset-4">
              Continue to the demo
            </a>{" "}
            — or jump to the{" "}
            <a href="#faq" className="font-bold text-brand underline underline-offset-4">
              questions everyone asks
            </a>
            .
          </p>
        </section>

        {/* Quick facts */}
        <section
          aria-label="PublishRank product snapshot"
          className="grid gap-3 py-10 sm:grid-cols-2 lg:grid-cols-4"
        >
          {[
            ["GPLv2+", "Free and open source"],
            ["134", "Local SEO profiles across 14 niches"],
            [`v${CURRENT_RELEASE}`, "Current release"],
            ["14", "Languages with right-to-left support"],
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

        {/* 3 · Watch the demo */}
        <section aria-labelledby="demo-title" className="py-10 md:py-14">
          <div className="max-w-3xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-brand">
              Watch · 7m 45s captioned tour
            </p>
            <h2 id="demo-title" className="mt-2 text-3xl font-extrabold md:text-4xl">
              See PublishRank {CURRENT_RELEASE} in action.
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              The 12-step Setup Wizard, Site Navigation schema with your own page names, Smart
              Coach in the editor, Schema Studio templates on desktop and phone, and the Arabic
              right-to-left interface.
            </p>
          </div>
          <figure className="mt-8 overflow-hidden rounded-2xl border bg-card shadow-[var(--shadow-card)]">
            <video
              className="aspect-video w-full bg-black"
              controls
              preload="none"
              poster={DEMO_VIDEO_320.thumbnailPath}
              aria-label={DEMO_VIDEO_320.title}
            >
              <source src={DEMO_VIDEO_320.filePath} type="video/mp4" />
              Your browser does not support HTML5 video.{" "}
              <a href={DEMO_VIDEO_320.filePath}>Download the demo video</a>.
            </video>
            <figcaption className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 text-sm text-muted-foreground">
              <span>
                <strong className="text-foreground">{DEMO_VIDEO_320.title}</strong> — captioned
                tour, no audio track needed.
              </span>
              <span className="flex flex-wrap gap-4 font-bold">
                <a href={DEMO_VIDEO_320.filePath} className="text-brand underline underline-offset-4">
                  Download MP4
                </a>
                <Link to="/video" className="text-brand underline underline-offset-4">
                  All videos
                </Link>
              </span>
            </figcaption>
          </figure>
        </section>

        {/* 4 · What's new in the current release */}
        <section aria-labelledby="whats-new-title" className="border-t py-12 md:py-16">
          <div className="max-w-3xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-brand">
              What&apos;s new · Version {CURRENT_RELEASE}
            </p>
            <h2 id="whats-new-title" className="mt-2 text-3xl font-extrabold md:text-4xl">
              New in {CURRENT_RELEASE}: coach your content, template your schema, finish setup in
              12 steps.
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              {latestRelease.summary} Requires WordPress {latestRelease.minimumWp}+ and PHP{" "}
              {latestRelease.minimumPhp}+; tested up to WordPress {latestRelease.testedUpTo}.
            </p>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3" data-gsap-stagger>
            {whatsNew320.map(({ Icon, title, text }) => (
              <article key={title} className="spotlight flex h-full flex-col p-6">
                <span className="icon-tile">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-bold">{title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </article>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link
              to="/changelog"
              className="inline-flex min-h-11 items-center gap-2 font-bold text-brand underline underline-offset-4"
            >
              Read the full changelog <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/wordpress-org-release"
              className="inline-flex min-h-11 items-center gap-2 font-bold text-brand underline underline-offset-4"
            >
              Official WordPress.org release <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* 5 · Core capabilities */}
        <section aria-labelledby="controls-title" className="border-t py-12 md:py-16">
          <div className="max-w-3xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-brand">
              Core capabilities · In order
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
          <Link
            to="/features"
            className="mt-6 inline-flex min-h-11 items-center gap-2 font-bold text-brand underline underline-offset-4"
          >
            Browse every feature <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </section>

        {/* 6 · How search visibility works */}
        <section aria-labelledby="seo-journey-title" className="border-t py-10 md:py-14">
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

        {/* 7 · How to use it */}
        <section aria-labelledby="operating-model-title" className="border-t py-12 md:py-16">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-brand">
                How to use it · A repeatable model
              </p>
              <h2 id="operating-model-title" className="mt-2 text-3xl font-extrabold md:text-4xl">
                Make each change reviewable before it reaches production.
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Start with clear ownership, run the Setup Wizard, validate representative pages on
                staging, and keep a record of how your site handles search output.
              </p>
              <Link
                to="/documentation"
                className="mt-5 inline-flex min-h-11 items-center gap-2 font-bold text-brand underline underline-offset-4"
              >
                Read the setup handbook <ArrowRight className="h-4 w-4" aria-hidden="true" />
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

        {/* 8 · Local SEO */}
        <LocalBusinessOverview />

        {/* 9 · Who it's for */}
        <section id="audiences" aria-labelledby="audiences-title" className="border-t py-12 md:py-16">
          <div className="max-w-3xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-brand">
              Who it&apos;s for
            </p>
            <h2 id="audiences-title" className="mt-2 text-3xl font-extrabold md:text-4xl">
              Built for business and publishing teams.
            </h2>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {audiences.map(({ Icon, title, text, cta, to }) => (
              <article
                key={title}
                className="flex h-full flex-col rounded-xl border bg-card p-6 shadow-[var(--shadow-card)] transition duration-200 hover:-translate-y-1 hover:shadow-[var(--shadow-window)]"
              >
                <span className="icon-tile">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-bold">{title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{text}</p>
                <Link
                  to={to}
                  className="mt-4 inline-flex min-h-10 items-center gap-1 text-sm font-semibold text-brand underline underline-offset-4"
                >
                  {cta}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </section>

        {/* 10 · Screenshots */}
        <section aria-labelledby="screenshots-title" className="border-t py-8 md:py-12">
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

        {/* Principles */}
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

        {/* 11 · FAQ */}
        <section className="py-10 md:py-14">
          <FaqSection />
        </section>

        {/* 13 · Keep exploring */}
        <section
          id="keep-exploring"
          aria-labelledby="keep-exploring-title"
          className="scroll-mt-24 border-t py-12 md:py-16"
        >
          <div className="max-w-3xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-brand">
              Keep exploring
            </p>
            <h2 id="keep-exploring-title" className="mt-2 text-3xl font-extrabold md:text-4xl">
              Still curious? There&apos;s more to discover.
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Compare your options, read the publisher guides, follow the newsroom, or talk to the
              team. The homepage is your map — these doors lead everywhere else.
            </p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {keepExploringPaths.map(({ Icon, title, text, cta, to }) => (
              <article
                key={title}
                className="flex h-full flex-col rounded-xl border bg-card p-6 shadow-[var(--shadow-card)] transition duration-200 hover:-translate-y-1 hover:border-brand/40 hover:shadow-[var(--shadow-window)]"
              >
                <span className="icon-tile">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-bold">{title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{text}</p>
                <Link
                  to={to}
                  className="mt-4 inline-flex min-h-10 items-center gap-1 text-sm font-semibold text-brand underline underline-offset-4"
                >
                  {cta}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-semibold">
            <Link to="/about" className="inline-flex min-h-10 items-center gap-2 text-brand underline underline-offset-4">
              About PublishRank <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link to="/contact" className="inline-flex min-h-10 items-center gap-2 text-brand underline underline-offset-4">
              Talk to the team <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link to="/website-creation" className="inline-flex min-h-10 items-center gap-2 text-muted-foreground hover:text-brand">
              Optional extra: website creation <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>

      {/* 12 · Download */}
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
