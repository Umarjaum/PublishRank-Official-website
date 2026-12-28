import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Building2,
  Check,
  CircleAlert,
  ClipboardCheck,
  Code2,
  Crown,
  Download,
  Eye,
  FileJson2,
  Gauge,
  Globe,
  Info,
  Layers,
  Languages,
  Link2,
  Lock,
  Minus,
  MousePointerClick,
  Newspaper,
  Play,
  RefreshCw,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Trophy,
  Users,
  Wand2,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { DownloadLink } from "@/components/download-link";
import { CURRENT_RELEASE } from "@/lib/site";

// Competitor values summarize each vendor's publicly documented feature
// availability for their free core edition at the time of writing; plan
// boundaries change, so the page tells readers to verify with vendor docs.
// PublishRank values follow the plugin's documented 3.2.0 toolkit.
type Cell = "yes" | "no" | string;

type ComparisonGroup = {
  id: string;
  eyebrow: string;
  title: string;
  intro: string;
  Icon: LucideIcon;
  rows: { feature: string; detail?: string; values: [Cell, Cell, Cell, Cell, Cell] }[];
};

const competitors = ["Yoast SEO", "Rank Math", "SEOPress", "All in One SEO"] as const;

const groups: ComparisonGroup[] = [
  {
    id: "core-seo",
    eyebrow: "Core SEO foundation",
    title: "The essentials every site needs",
    intro:
      "Titles, discovery and structured data — the output search engines read first. PublishRank keeps all of it in one reviewable place.",
    Icon: Search,
    rows: [
      { feature: "XML sitemaps", detail: "Page, post, image and video coverage", values: ["yes", "yes", "yes", "yes", "yes"] },
      { feature: "Google News sitemap", detail: "For news publishers", values: ["yes", "Add-on", "yes", "yes", "Pro plan"] },
      { feature: "Article & news structured data", detail: "Connected author and publisher entities", values: ["yes", "yes", "yes", "yes", "yes"] },
      { feature: "Schema Studio templates", detail: "75 ready-made templates; every Schema.org type choosable", values: ["yes", "Varies", "Varies", "Varies", "Varies"] },
      { feature: "Search & social snippet previews", detail: "See the public card before you publish", values: ["yes", "yes", "yes", "yes", "yes"] },
      { feature: "Redirect manager", detail: "Move URLs without losing the trail", values: ["yes", "Add-on", "yes", "yes", "Pro plan"] },
      { feature: "404 monitor", detail: "Find broken destinations early", values: ["yes", "Add-on", "yes", "Pro plan", "Pro plan"] },
      { feature: "Internal link suggestions", detail: "Connect related stories and pages", values: ["yes", "Add-on", "yes", "Pro plan", "Pro plan"] },
      { feature: "Bulk metadata editing", detail: "Review many pages in one pass", values: ["yes", "Add-on", "yes", "yes", "Pro plan"] },
      { feature: "AI-crawler controls (llms.txt)", detail: "Publish machine-readable discovery", values: ["yes", "yes", "yes", "yes", "Varies"] },
    ],
  },
  {
    id: "publishing",
    eyebrow: "Publishing operations",
    title: "Built for teams that publish daily",
    intro:
      "Where PublishRank separates itself: editorial roles, structured-data auditing and maintenance tools are part of the free core — not paid extras.",
    Icon: Newspaper,
    rows: [
      { feature: "Dedicated newsroom with assigned roles", detail: "Draft review, authors and archive upkeep", values: ["yes", "no", "no", "no", "no"] },
      { feature: "Schema Aggregator endpoint", detail: "One machine-readable feed to audit your whole graph", values: ["yes", "no", "no", "no", "no"] },
      { feature: "Action Centre review queue", detail: "Query Intelligence, Click Rescue, Content Decay and Site Audit in one workspace", values: ["yes", "Varies", "Varies", "Varies", "Varies"] },
      { feature: "Topic Clusters with link map", detail: "Pillars, gaps and overlaps — no automatic rewriting", values: ["yes", "Varies", "Varies", "Varies", "Varies"] },
      { feature: "Automatic year for copyright notices", detail: "Footers roll into the new year on their own", values: ["yes", "no", "no", "no", "no"] },
    ],
  },
  {
    id: "business",
    eyebrow: "Business visibility",
    title: "Local and store SEO, ready out of the box",
    intro:
      "A café, a clinic and a WooCommerce store do not describe themselves the same way. PublishRank ships trade-shaped profiles instead of one generic form.",
    Icon: Building2,
    rows: [
      { feature: "134 Local SEO business profiles", detail: "Across 14 niches, mapped to LocalBusiness schema", values: ["yes", "Varies", "Varies", "Varies", "Varies"] },
      { feature: "WooCommerce SEO controls", detail: "Product structured data and shop discovery", values: ["yes", "yes", "yes", "Varies", "Varies"] },
      { feature: "12-step Setup Wizard", detail: "Guided configuration with validation and review", values: ["yes", "Varies", "Varies", "Varies", "Varies"] },
      { feature: "14 starter languages, RTL checked", detail: "Arabic and Urdu layouts verified right-to-left", values: ["yes", "Varies", "Varies", "Varies", "Varies"] },
    ],
  },
  {
    id: "editor",
    eyebrow: "Editor intelligence",
    title: "Guidance while you write — on your own site",
    intro:
      "Smart Coach runs inside the block and Classic Editor. Nothing you draft is sent to an external service, and no account or API key is needed.",
    Icon: Wand2,
    rows: [
      { feature: "Smart Coach in the editor", detail: "Searcher intent, headline check and next steps first", values: ["yes", "Varies", "Varies", "Varies", "Varies"] },
      { feature: "Story-level SEO & readability analysis", detail: "Checks with reasons, not just scores", values: ["yes", "yes", "yes", "yes", "yes"] },
      { feature: "Minor edit for typo fixes", detail: "Preserves the real modified date, with an audit record", values: ["yes", "no", "no", "no", "no"] },
      { feature: "Runs fully on your WordPress site", detail: "No account, no key, no text sent anywhere", values: ["yes", "Varies", "Varies", "Varies", "Varies"] },
    ],
  },
  {
    id: "protection",
    eyebrow: "Protection & migration",
    title: "Safer switching, calmer maintenance",
    intro:
      "Move from Yoast SEO or Rank Math with a dry-run preview and rollback snapshot — and keep the login page protected without another plugin.",
    Icon: ShieldCheck,
    rows: [
      { feature: "Built-in WP Hide Login", detail: "Custom sign-in address, configured in PublishRank", values: ["yes", "no", "no", "no", "no"] },
      { feature: "Migration from Yoast SEO & Rank Math", detail: "Dry run, field selection, merge or overwrite, rollback snapshot", values: ["yes", "—", "—", "—", "—"] },
      { feature: "Duplicate-output checks", detail: "Spot metadata or schema emitted twice", values: ["yes", "Varies", "Varies", "Varies", "Varies"] },
      { feature: "Free core edition", detail: "GPLv2+, no account required", values: ["yes", "yes", "yes", "yes", "yes"] },
    ],
  },
];

const verdictCards: { Icon: LucideIcon; title: string; text: string; to: string; cta: string }[] = [
  {
    Icon: Newspaper,
    title: "You run a newsroom",
    text: "Assigned roles, News sitemaps, the Schema Aggregator and archive tools are already in the free core.",
    to: "/features",
    cta: "See publishing tools",
  },
  {
    Icon: Building2,
    title: "You run a local business or shop",
    text: "134 trade-shaped Local SEO profiles and WooCommerce controls describe your business accurately.",
    to: "/features",
    cta: "See business tools",
  },
  {
    Icon: RefreshCw,
    title: "You are switching plugins",
    text: "Dry-run migration from Yoast SEO or Rank Math, with a rollback snapshot before anything changes.",
    to: "/install",
    cta: "Plan the switch safely",
  },
];

const checklistSteps: { Icon: LucideIcon; title: string; text: string }[] = [
  {
    Icon: ClipboardCheck,
    title: "Test the same stories",
    text: "Use identical articles and configuration in each plugin, on staging — never judge from a settings screen alone.",
  },
  {
    Icon: Eye,
    title: "Inspect the rendered output",
    text: "Check final HTML, structured data and sitemap entries. Duplicate tags are where plugin conflicts start.",
  },
  {
    Icon: Users,
    title: "Ask your writers",
    text: "Editorial suggestions only help if the team finds them useful in the editor they actually use.",
  },
  {
    Icon: ShieldCheck,
    title: "Keep a rollback path",
    text: "Back up first, record current titles, canonicals and robots directives, and validate before going live.",
  },
];

function CellValue({ value, brand }: { value: Cell; brand?: boolean }) {
  if (value === "yes") {
    return (
      <span
        className={
          brand
            ? "inline-grid h-7 w-7 place-items-center rounded-full bg-brand text-primary-foreground shadow-[var(--shadow-card)]"
            : "inline-grid h-7 w-7 place-items-center rounded-full bg-success/15 text-success"
        }
        aria-label="Included"
        title="Included"
      >
        <Check className="h-4 w-4" strokeWidth={3} aria-hidden="true" />
        <span className="sr-only">Included</span>
      </span>
    );
  }
  if (value === "no" || value === "—") {
    return (
      <span
        className="inline-grid h-7 w-7 place-items-center rounded-full bg-muted text-muted-foreground"
        aria-label="Not included"
        title="Not included"
      >
        <Minus className="h-4 w-4" aria-hidden="true" />
        <span className="sr-only">Not included</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center rounded-full border border-border bg-background px-2.5 py-1 text-[11px] font-bold text-muted-foreground">
      {value}
    </span>
  );
}

function GroupTable({ group }: { group: ComparisonGroup }) {
  const GroupIcon = group.Icon;
  return (
    <section id={group.id} aria-labelledby={`${group.id}-title`} className="min-w-0 max-w-full scroll-mt-28">
      <div className="flex items-start gap-4">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand-soft text-brand">
          <GroupIcon className="h-6 w-6" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-brand">
            {group.eyebrow}
          </p>
          <h3 id={`${group.id}-title`} className="mt-1 text-2xl font-extrabold leading-tight">
            {group.title}
          </h3>
          <p className="mt-2 max-w-3xl leading-relaxed text-muted-foreground">{group.intro}</p>
        </div>
      </div>

      <div className="mt-5 w-full min-w-0 max-w-full overflow-x-auto rounded-2xl border bg-card shadow-[var(--shadow-card)]">
        <table className="w-full min-w-[820px] border-collapse text-left text-sm">
          <caption className="sr-only">
            {group.title}: PublishRank compared with Yoast SEO, Rank Math, SEOPress and All in One
            SEO in their free core editions
          </caption>
          <thead>
            <tr className="border-b bg-muted/60 text-xs uppercase tracking-wide text-muted-foreground">
              <th scope="col" className="px-5 py-4 font-extrabold">
                Feature
              </th>
              <th
                scope="col"
                className="border-x-2 border-brand bg-brand-soft px-4 py-4 text-center font-extrabold text-brand"
              >
                <span className="inline-flex items-center gap-1.5">
                  <Crown className="h-4 w-4" aria-hidden="true" />
                  PublishRank
                </span>
              </th>
              {competitors.map((name) => (
                <th scope="col" key={name} className="px-4 py-4 text-center font-bold">
                  {name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {group.rows.map((row, index) => (
              <tr
                key={row.feature}
                className={`align-middle transition-colors hover:bg-brand-soft/40 ${
                  index % 2 === 1 ? "bg-muted/25" : ""
                }`}
              >
                <th scope="row" className="px-5 py-4">
                  <span className="block font-semibold text-foreground">{row.feature}</span>
                  {row.detail && (
                    <span className="mt-0.5 block text-xs leading-relaxed text-muted-foreground">
                      {row.detail}
                    </span>
                  )}
                </th>
                <td className="border-x-2 border-brand bg-brand-soft/70 px-4 py-4 text-center">
                  <CellValue value={row.values[0]} brand />
                </td>
                {row.values.slice(1).map((value, i) => (
                  <td key={competitors[i]} className="px-4 py-4 text-center">
                    <CellValue value={value} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs font-semibold text-muted-foreground md:hidden">
        Swipe sideways on the table to see all five plugins.
      </p>
    </section>
  );
}

export function ComparisonExperience() {
  return (
    <div className="site-width py-10 md:py-14">
      {/* Verdict snapshot */}
      <section aria-labelledby="comparison-verdict-title">
        <div className="max-w-3xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-brand">
            The short answer
          </p>
          <h2 id="comparison-verdict-title" className="mt-2 text-3xl font-extrabold md:text-4xl">
            Choose by the job — not by the loudest feature list.
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Every major plugin covers the core basics well. The real differences appear in daily
            publishing, business profiles, editor guidance and how safely you can switch. Start with
            the door that matches your site:
          </p>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {verdictCards.map(({ Icon, title, text, to, cta }) => (
            <article
              key={title}
              className="flex h-full flex-col rounded-2xl border bg-card p-6 shadow-[var(--shadow-card)] transition duration-200 hover:-translate-y-1 hover:border-brand/40 hover:shadow-[var(--shadow-window)]"
            >
              <span className="icon-tile">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-lg font-bold">{title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{text}</p>
              <Link
                to={to}
                className="mt-4 inline-flex min-h-10 items-center gap-1 text-sm font-semibold text-brand underline underline-offset-4"
              >
                {cta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-6 grid gap-3 rounded-2xl border border-brand/25 bg-brand-soft p-5 sm:grid-cols-2 lg:grid-cols-4 md:p-6">
          {[
            { Icon: Trophy, value: "Free core", label: "GPLv2+ · no account needed" },
            { Icon: Layers, value: "5 groups", label: "Core, publishing, business, editor, protection" },
            { Icon: FileJson2, value: "75 templates", label: "Schema Studio, every Schema.org type choosable" },
            { Icon: Languages, value: "14 languages", label: "Arabic & Urdu RTL checked" },
          ].map(({ Icon, value, label }) => (
            <div key={value} className="flex items-start gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-background text-brand shadow-[var(--shadow-card)]">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-extrabold text-brand">{value}</p>
                <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Jump links */}
      <nav aria-label="Comparison sections" className="mt-10 flex flex-wrap gap-2">
        {groups.map((group) => (
          <a
            key={group.id}
            href={`#${group.id}`}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border bg-card px-4 text-sm font-bold shadow-[var(--shadow-card)] transition hover:border-brand/40 hover:bg-brand-soft hover:text-brand"
          >
            <group.Icon className="h-4 w-4 text-brand" aria-hidden="true" />
            {group.eyebrow}
          </a>
        ))}
        <a
          href="#switch-safely"
          className="inline-flex min-h-11 items-center gap-2 rounded-full border bg-card px-4 text-sm font-bold shadow-[var(--shadow-card)] transition hover:border-brand/40 hover:bg-brand-soft hover:text-brand"
        >
          <ClipboardCheck className="h-4 w-4 text-brand" aria-hidden="true" />
          Evaluation checklist
        </a>
      </nav>

      {/* Grouped tables */}
      <div className="mt-12 min-w-0 space-y-14">
        {groups.map((group) => (
          <GroupTable key={group.id} group={group} />
        ))}
      </div>

      {/* Legend + honesty note */}
      <div className="mt-10 grid gap-4 lg:grid-cols-[1fr_1.4fr]">
        <div className="rounded-2xl border bg-card p-5 shadow-[var(--shadow-card)] md:p-6">
          <h3 className="flex items-center gap-2 font-extrabold">
            <Eye className="h-5 w-5 text-brand" aria-hidden="true" />
            How to read this table
          </h3>
          <ul className="mt-4 grid gap-3 text-sm">
            <li className="flex items-center gap-3">
              <CellValue value="yes" brand />
              <span>
                <strong>Included</strong> in the free core edition.
              </span>
            </li>
            <li className="flex items-center gap-3">
              <CellValue value="Add-on" />
              <span>
                Available, but as a <strong>paid add-on or Pro plan</strong> feature.
              </span>
            </li>
            <li className="flex items-center gap-3">
              <CellValue value="Varies" />
              <span>
                Approach differs by edition — <strong>check the vendor’s current docs</strong>.
              </span>
            </li>
            <li className="flex items-center gap-3">
              <CellValue value="no" />
              <span>
                Not part of the documented free edition.
              </span>
            </li>
          </ul>
        </div>
        <p className="flex gap-3 rounded-2xl border border-border bg-muted/50 p-5 text-sm leading-relaxed text-muted-foreground md:p-6">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
          <span>
            Competitor columns summarize publicly documented free-edition features at the time of
            writing. Plans and features change — verify current details with each vendor’s
            documentation before deciding. PublishRank’s column follows its documented{" "}
            {CURRENT_RELEASE} toolkit. No plugin guarantees rankings, traffic or rich results:
            search engines decide crawling, indexing and display. Always evaluate on your own
            staging site with representative pages.
          </span>
        </p>
      </div>

      {/* Evaluation checklist */}
      <section id="switch-safely" aria-labelledby="switch-safely-title" className="mt-14 scroll-mt-28">
        <div className="max-w-3xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-brand">
            Before you decide
          </p>
          <h2 id="switch-safely-title" className="mt-2 text-3xl font-extrabold md:text-4xl">
            A fair test takes an afternoon.
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Feature tables start the conversation; your own pages finish it. Run the same stories
            through each candidate and compare the output your team will actually maintain.
          </p>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {checklistSteps.map(({ Icon, title, text }, index) => (
            <article
              key={title}
              className="rounded-2xl border bg-card p-6 shadow-[var(--shadow-card)] transition duration-200 hover:-translate-y-1 hover:border-brand/40 hover:shadow-[var(--shadow-window)]"
            >
              <div className="flex items-center justify-between">
                <span className="icon-tile">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="font-mono text-xs font-bold text-brand">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-5 font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Migration + CTA */}
      <section
        aria-labelledby="comparison-next-steps-title"
        className="mt-12 overflow-hidden rounded-2xl bg-brand text-primary-foreground shadow-[var(--shadow-window)]"
      >
        <div className="grid gap-8 p-6 md:p-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-primary-foreground/75">
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              Switching from Yoast SEO or Rank Math
            </p>
            <h2 id="comparison-next-steps-title" className="mt-3 text-3xl font-extrabold">
              Dry run first. Rollback ready. Then switch.
            </h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-primary-foreground/85">
              PublishRank’s migration workspace previews every field before writing, lets you choose
              merge or overwrite deliberately, and keeps a rollback snapshot — so your titles,
              canonicals and schema stay yours throughout.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <DownloadLink className="inline-flex min-h-12 items-center gap-2 rounded-full bg-background px-6 py-3 font-bold text-ink shadow-[var(--shadow-card)] transition hover:-translate-y-0.5">
                <Download className="h-5 w-5 text-brand" aria-hidden="true" />
                Get PublishRank {CURRENT_RELEASE}
              </DownloadLink>
              <Link
                to="/install"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-primary-foreground/40 px-6 py-3 font-bold transition hover:bg-primary-foreground/10"
              >
                <MousePointerClick className="h-5 w-5" aria-hidden="true" />
                Read the install guide
              </Link>
            </div>
          </div>
          <ul className="grid gap-3 text-sm font-semibold">
            {[
              { Icon: Play, text: "Watch the 7m 45s demo before you install anything." },
              { Icon: BookOpen, text: "Follow the handbook for ownership and validation." },
              { Icon: Settings, text: "Run the 12-step Setup Wizard on a staging copy." },
              { Icon: BadgeCheck, text: "Check the live page for duplicate output afterwards." },
            ].map(({ Icon, text }) => (
              <li
                key={text}
                className="flex items-center gap-3 rounded-xl bg-primary-foreground/10 p-4"
              >
                <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className="flex items-center gap-2 border-t border-primary-foreground/20 px-6 py-4 text-xs text-primary-foreground/75 md:px-10">
          <CircleAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
          PublishRank prepares inspectable on-site signals. Crawling, indexing, rankings and rich
          results remain under search-engine control — no plugin can promise them.
        </p>
      </section>

      {/* Small print links */}
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-semibold">
        <Link to="/features" className="inline-flex min-h-10 items-center gap-2 text-brand underline underline-offset-4">
          <Layers className="h-4 w-4" aria-hidden="true" />
          Explore all features
        </Link>
        <Link to="/video" className="inline-flex min-h-10 items-center gap-2 text-brand underline underline-offset-4">
          <Play className="h-4 w-4" aria-hidden="true" />
          Watch the demo
        </Link>
        <Link to="/documentation" className="inline-flex min-h-10 items-center gap-2 text-brand underline underline-offset-4">
          <BookOpen className="h-4 w-4" aria-hidden="true" />
          Read the handbook
        </Link>
        <Link to="/support" className="inline-flex min-h-10 items-center gap-2 text-muted-foreground hover:text-brand">
          <Wrench className="h-4 w-4" aria-hidden="true" />
          Support &amp; troubleshooting
        </Link>
        <span className="inline-flex min-h-10 items-center gap-2 text-muted-foreground">
          <Globe className="h-4 w-4" aria-hidden="true" />
          <Code2 className="h-4 w-4" aria-hidden="true" />
          <Gauge className="h-4 w-4" aria-hidden="true" />
          <Link2 className="h-4 w-4" aria-hidden="true" />
          <Lock className="h-4 w-4" aria-hidden="true" />
          <Sparkles className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>
    </div>
  );
}

// Backwards-compatible name for any existing imports.
export function ComparisonTable() {
  return <ComparisonExperience />;
}
