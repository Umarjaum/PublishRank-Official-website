// Single source of truth for PublishRank releases. The website (What's New page, download page,
// homepage badge) and the public JSON feed read by the WordPress plugin are built from this file,
// so a release is written once. Wording follows the plugin's own changelog; dates are only set
// when the release date is known.
export type ChangeKind = "feature" | "improvement" | "fix" | "security" | "compatibility";

export type ReleaseChange = { kind: ChangeKind; text: string };

export type Release = {
  version: string;
  /** ISO date (YYYY-MM-DD) or null when the release date was not recorded. */
  date: string | null;
  title: string;
  summary: string;
  minimumWp: string;
  minimumPhp: string;
  testedUpTo: string;
  changes: ReleaseChange[];
};

export const CHANGE_KIND_LABELS: Record<ChangeKind, string> = {
  feature: "New",
  improvement: "Improved",
  fix: "Fixed",
  security: "Security",
  compatibility: "Compatibility",
};

export const releases: Release[] = [
  {
    version: "3.2.0",
    date: "2026-12-27",
    title: "PublishRank SEO 3.2.0 — Smart Coach, Schema Studio templates and a 12-step Setup Wizard",
    summary:
      "Fixes custom names showing as Sample in Site Navigation and Article schema, adds the editor Smart Coach, 75 Schema Studio templates, a 12-step Setup Wizard, automatic year and starter translations. Requires WordPress 6.3+ and PHP 7.4+; tested up to WordPress 7.1. Existing settings are preserved.",
    minimumWp: "6.3",
    minimumPhp: "7.4",
    testedUpTo: "7.1",
    changes: [
      {
        kind: "fix",
        text: "Custom names in Site Navigation now appear in the preview and published structured data instead of Sample. Site Navigation was rebuilt: several groups, custom links, drag-and-drop, two levels, per-page names, duplicate/invalid address checks, follow-a-WordPress-menu option, live preview and breadcrumb names.",
      },
      {
        kind: "fix",
        text: "Article schema now uses your headline or entered name in the preview and on the live page in Simple and Advanced mode, instead of showing Sample.",
      },
      {
        kind: "feature",
        text: "Schema Studio modes are now called Simple and Advanced, with 75 ready-made templates in 19 categories. The type chooser lists every Schema.org type (1,016 types and 1,624 properties bundled), with an on-request check for newer types, any-property editing and pasted JSON-LD import in Advanced mode, and previews on a real matching page instead of Sample Page.",
      },
      {
        kind: "feature",
        text: "Smart Coach in the block and Classic Editor: what searchers most likely want for the focus keyword and whether the article delivers it, a headline check, next steps most important first with why and how, main topics and reader questions. It runs on your own site; no text is sent to any service and no account or key is needed.",
      },
      {
        kind: "feature",
        text: "Automatic year: copyright notices and year tokens follow the current year, while publication years and historical dates are never changed. It can be switched off.",
      },
      {
        kind: "feature",
        text: "Setup Wizard expanded to 12 steps with validation, Back, Skip, Save & exit and revisiting. Existing settings change only when a step is saved, recommended site-type settings apply only when ticked, and hiding the sign-in page is now optional in the wizard.",
      },
      {
        kind: "security",
        text: "Access Shield hidden sign-in address: the doubled-slash route to the standard sign-in page is closed, and the classic-theme error page with the hidden address active is fixed. Tested with four themes.",
      },
      {
        kind: "improvement",
        text: "How-to hints on every main screen: a short box with one ? mark that stays closed once dismissed and returns via ?. The Classic Editor recommendation now explains the benefits and that nothing is switched automatically.",
      },
      {
        kind: "compatibility",
        text: "Translation template regenerated (8,379 texts); starter translations for Arabic, Persian, Hindi, Bengali, Chinese, Japanese, Korean, Russian, French, German, Spanish and Portuguese; Urdu keeps its existing translation. RTL checked in Arabic/Urdu; screens checked at 390–1366px; existing settings preserved.",
      },
    ],
  },
  {
    version: "3.1.1",
    date: "2026-12-24",
    title: "PublishRank SEO 3.1.1 — clearer access to the Action Centre",
    summary:
      "Makes the Action Centre easier to find and keeps the PublishRank navigation clear across desktop and mobile. Requires WordPress 6.3+ and PHP 7.4+; tested up to WordPress 7.1.",
    minimumWp: "6.3",
    minimumPhp: "7.4",
    testedUpTo: "7.1",
    changes: [
      {
        kind: "improvement",
        text: "The Action Centre is directly accessible from the PublishRank menu, with clearer navigation on desktop and mobile.",
      },
    ],
  },
  {
    version: "3.1.0",
    date: null,
    title: "PublishRank SEO 3.1.0 — Action Centre and deeper content analysis",
    summary:
      "Introduces the Action Centre for query insights, click-rescue reviews, content decay, topic clusters, site audits and issue resolution, alongside deeper article analysis in the editors. The release notes do not record a publication date.",
    minimumWp: "6.3",
    minimumPhp: "7.4",
    testedUpTo: "7.1",
    changes: [
      {
        kind: "fix",
        text: "Dashboard tool-card button labels are corrected for contrast in the Aurora look, with the plugin screens and editor checked at desktop and phone widths.",
      },
      {
        kind: "feature",
        text: "The Action Centre brings an action queue, Query Intelligence, Click Rescue, Content Decay, Topic Clusters, Site Audit, issue resolution and settings into one reviewable workspace.",
      },
      {
        kind: "feature",
        text: "Query Intelligence groups Search Console queries with their pages, clicks, impressions, CTR, position, intent and period comparisons, with filters, pagination and CSV export. Search appearance and ranking outcomes remain under search-engine control.",
      },
      {
        kind: "feature",
        text: "Click Rescue identifies snippets whose clicks are low relative to position, offers locally generated title and description alternatives for review, stores approved edits with revisions, and supports rollback and later comparison. It does not promise ranking gains.",
      },
      {
        kind: "feature",
        text: "Content Decay tracks configurable declines in clicks, impressions, position or query coverage with a minimum-data floor, affected queries, history and suggested recovery steps.",
      },
      {
        kind: "feature",
        text: "Topic Clusters provide editable groups, pillar detection, missing-link and overlap signals, a link map and content-gap views; the plugin does not merge, rewrite or link articles automatically.",
      },
      {
        kind: "feature",
        text: "Site Audit uses a bounded crawler limited to the site's own host and reports technical issues such as broken links, redirect chains, canonical or noindex conflicts, missing metadata and invalid JSON-LD.",
      },
      {
        kind: "feature",
        text: "The Issue Resolution Centre de-duplicates findings and records evidence, explanations, recommended corrections, available fixes, review status and history.",
      },
      {
        kind: "improvement",
        text: "Block and Classic editor content analysis adds checks for vague or thin sections, heading order, repeated text, unexplained abbreviations, old years, image text and captions, with reasons shown for each finding.",
      },
      {
        kind: "compatibility",
        text: "The release notes state that database version 9 adds four tables while leaving existing tables, settings and public output unchanged.",
      },
    ],
  },
  {
    version: "2.28.0",
    date: "2026-12-10",
    title: "PublishRank SEO 2.28.0 — minor edits and a more focused editor",
    summary:
      "Shortens the admin menu and block-editor SEO panel, adds one-save Minor edit for typo fixes on published content, and makes the SEO panel read-only for users without Edit SEO. Package metadata lists WordPress 6.3+, PHP 7.4+ and tested up to 7.1. The supplied status reports targeted WordPress 7.2/PHP 8.4/SQLite checks; PHP 7.4, MySQL/MariaDB and the owner's live site were not verified.",
    minimumWp: "6.3",
    minimumPhp: "7.4",
    testedUpTo: "7.1",
    changes: [
      {
        kind: "improvement",
        text: "Admin navigation groups less-used screens under a collapsed More tools section. No screen or direct link was removed.",
      },
      {
        kind: "improvement",
        text: "The block-editor SEO panel fits six tabs on one row, uses a compact score summary and opens check explanations on demand.",
      },
      {
        kind: "feature",
        text: "Minor edit preserves the modified date for one save on a published post. It is skipped when the headline, publication date or status changes and records each use.",
      },
      {
        kind: "fix",
        text: "The block-editor SEO panel now locks fields and explains the Edit SEO permission for users who cannot edit those fields; server-side permission checks remain in place.",
      },
      {
        kind: "compatibility",
        text: "Supplied status reports 346 integration checks on sandbox WordPress 7.2/PHP 8.4/SQLite and browser runs as administrator, author and contributor; it also reports one Classic Editor Minor edit save. PHP 7.4, MySQL/MariaDB and the owner's live site were not verified. Metadata lists WordPress 6.3+, PHP 7.4+ and tested up to 7.1.",
      },
    ],
  },
  {
    version: "2.27.1",
    date: "2026-12-08",
    title: "PublishRank SEO 2.27.1 — core asset cache token fix",
    summary:
      "Fixes stale cached WordPress toolbar CSS and doubled icons after a core update when Hide the WordPress version is enabled. Core CSS/JS URLs keep a non-revealing opaque token that changes per core release. The supplied package metadata declares WordPress 6.3+, PHP 7.4+ and tested up to WordPress 7.1; the targeted WordPress 7.2 reproduction is not broad compatibility testing.",
    minimumWp: "6.3",
    minimumPhp: "7.4",
    testedUpTo: "7.1",
    changes: [
      {
        kind: "fix",
        text: "When Hide the WordPress version is enabled, WordPress core CSS and JavaScript URLs retain an opaque, non-revealing cache token that changes with each core release. This prevents stale cached toolbar CSS and doubled icons after a core update.",
      },
      {
        kind: "compatibility",
        text: "The supplied package metadata declares WordPress 6.3+, PHP 7.4+ and tested up to WordPress 7.1. The targeted fix was reproduced on WordPress 7.2; this does not establish broad compatibility or general test coverage through 7.2.",
      },
    ],
  },
  {
    version: "2.27.0",
    date: "2026-12-07",
    title: "PublishRank SEO 2.27.0 — privacy, News sitemaps and reliability",
    summary:
      "Corrects News sitemap eligibility, strengthens analytics privacy and REST protections, and improves sitemap freshness and article-score feedback. The report records disposable WordPress 7.1.5 / PHP 8.4.28 / SQLite checks and lists untested environments and areas; the owner's live site was not tested.",
    minimumWp: "6.3",
    minimumPhp: "7.4",
    testedUpTo: "7.1",
    changes: [
      {
        kind: "fix",
        text: "News sitemap eligibility and ordering use the original publication date only; editing an older article no longer makes it appear newly published. The configurable freshness window remains unchanged.",
      },
      {
        kind: "security",
        text: "First-party analytics honors Do Not Track and Global Privacy Control on the server as well as in the page script, and supports a visitor opt-out button through [publishrank_analytics_optout].",
      },
      {
        kind: "improvement",
        text: "Analytics documentation now explains the daily pseudonymous visitor code derived from request data, one-day code retention, the configurable aggregate-data retention period and that analytics remain on the publisher's site.",
      },
      {
        kind: "security",
        text: "Protected PublishRank editorial metadata is no longer exposed to anonymous visitors through the core WordPress posts REST endpoint; public keywords no longer reveal editorial focus terms by default.",
      },
      {
        kind: "security",
        text: "Newsroom duplicate-headline checks no longer disclose another author's unpublished headline to users who cannot edit that draft.",
      },
      {
        kind: "fix",
        text: "Search-result pages now use their own canonical URL and schema IDs and a search-specific title instead of homepage metadata.",
      },
      {
        kind: "fix",
        text: "Sitemap caches refresh after site-address, permalink and excluded-category changes; large sitemap indexes track the current shard count and recount overdue totals on demand.",
      },
      {
        kind: "improvement",
        text: "The SEO score now caps short articles and articles with multiple failed checks at lower levels and explains the ceiling to editors.",
      },
      {
        kind: "compatibility",
        text: "Supplied report: 321 integration and 161 browser checks on disposable WordPress 7.1.5/PHP 8.4.28/SQLite. Its named test scripts are absent from published source, so results are not independently reproducible. The live owner site, WordPress 6.3/PHP 7.4, MySQL/MariaDB, multisite, WooCommerce, and multilingual integrations were not tested.",
      },
    ],
  },
  {
    version: "2.26.2",
    date: "2026-11-24",
    title: "PublishRank SEO 2.26.2 — safer editor saves, media controls and REST API",
    summary:
      "Unifies Classic and block-editor workflows, protects SEO edits and REST editorial data, adds media-management and licence fields, expands previews, and introduces the REST API. The included report documents a WordPress 7.1.5, PHP 8.3 and SQLite test environment, with explicit untested areas.",
    minimumWp: "6.3",
    minimumPhp: "7.4",
    testedUpTo: "7.1",
    changes: [
      {
        kind: "security",
        text: "SEO changes now require the Edit SEO permission alongside the ability to edit the post. Existing post editors retain the permission after upgrade; administrators can change role access in PublishRank → Roles.",
      },
      {
        kind: "fix",
        text: "The block-editor bridge now runs PublishRank's own field savers once instead of replaying every save_post handler; the report records a test counter confirming the third-party handler ran once.",
      },
      {
        kind: "feature",
        text: "Classic Editor brings seven SEO areas into one movable, resizable dock with Fields, Preview, Analysis, Schema, Multilingual and Media tabs; users without Edit SEO see read-only values.",
      },
      {
        kind: "feature",
        text: "A Media tab lists images used by an item and supports in-place Media Library metadata edits, external social-image checks, social-image selection and a safe dry run for file-URL replacement.",
      },
      {
        kind: "feature",
        text: "Image licence fields cover credit, creator, copyright, licence URL and acquisition page, and can populate ImageObject metadata; upload IPTC credit and copyright are used when fields are empty.",
      },
      {
        kind: "improvement",
        text: "Editor previews add Bing search results and separate LinkedIn and WhatsApp cards alongside Google, Facebook and X; previews use real image dimensions and are labelled simulations.",
      },
      {
        kind: "improvement",
        text: "The block-editor sidebar has a visible SEO toolbar button with live score, a resizable sidebar and floating window, crimson accents, and a read-only notice for users without Edit SEO.",
      },
      {
        kind: "feature",
        text: "The publishrank/v1 REST API adds post SEO GET/PATCH, analysis, rendered head data for headless sites, schema and sitemap endpoints. Endpoint details and permissions are documented in the release REST-API.md.",
      },
      {
        kind: "security",
        text: "Focus keywords and keyphrases are no longer returned publicly through the REST API; editorial fields are returned only to users who can edit the post unless the compatibility filter is used.",
      },
      {
        kind: "improvement",
        text: "Analytics collection adds a configurable per-visitor rate limit and rejects paths longer than the accepted limit.",
      },
      {
        kind: "fix",
        text: "The invalid Schema.org type SatireNewsArticle is replaced by SatiricalArticle; posts with the older saved value are mapped automatically.",
      },
      {
        kind: "improvement",
        text: "Schema Studio shows when each Google requirement was last reviewed; the supplied report notes that its review dates were not re-verified against live Google documentation for this release.",
      },
      {
        kind: "improvement",
        text: "The package removes stale duplicate src/assets copies so assets/ remains the single shipped source for those files.",
      },
      {
        kind: "compatibility",
        text: "The supplied report records WordPress 7.1.5, PHP 8.3 and SQLite checks, PHP lint on 266 files with zero errors, and PHPCompatibility 9.3 with one PHP 7.4 finding fixed. WordPress 6.3/PHP 7.4 runtime, MySQL/MariaDB, multisite, WooCommerce, multilingual plugins, mobile editor, RTL, full accessibility and performance checks were not performed.",
      },
    ],
  },
  {
    version: "2.26.1",
    date: "2026-11-21",
    title: "PublishRank SEO 2.26.1 — editor workflow and safer site maintenance",
    summary:
      "The v4 release improves the dashboard and Gutenberg editor, adds movable live previews, and strengthens media migrations, 404 diagnosis, bulk SEO review, Schema Studio and video sitemap discovery. The report records sandbox testing and explicitly lists limits.",
    minimumWp: "6.3",
    minimumPhp: "7.4",
    testedUpTo: "7.1",
    changes: [
      {
        kind: "improvement",
        text: "The dashboard is more compact and readable: feature switches stay one row tall, site metrics and the score ring are clearer, configuration and sitemap panels sit together on wide screens, and technical-health rows stack on phones.",
      },
      {
        kind: "feature",
        text: "The Gutenberg editor now has one persistent PublishRank SEO sidebar with SEO, Social, Schema, Advanced and Insights tabs, discoverable controls, saved preferences, and no duplicate boxes below the editor. The editor can also be popped out, moved, minimised, resized and docked; on phones it opens as a bottom sheet.",
      },
      {
        kind: "improvement",
        text: "Google desktop/mobile and Facebook/LinkedIn/X previews update live from unsaved edits using the page output code. Title and description length bars indicate whether text is short, in range, too long or missing.",
      },
      {
        kind: "feature",
        text: "Media Link Manager can find media and references, plan and preview URL changes, check collisions and MIME types, apply and verify migrations, add redirects for moved local files, and roll back. Ambiguous or unsupported references are reported, not guessed; attachment GUIDs are not rewritten.",
      },
      {
        kind: "improvement",
        text: "Media health scans find missing and duplicate files and content that links to absent uploads; optional media-host/CDN rewriting covers attachment URLs, srcset and content images.",
      },
      {
        kind: "improvement",
        text: "The 404 Monitor records referring host and path without an IP, distinguishes own-site broken links from external referrals, links to the source post, diagnoses likely causes, and offers one-click redirects only for high-confidence fixes. Missing uploads return a true 404.",
      },
      {
        kind: "improvement",
        text: "Schema Studio adds searchable categories, Basic and Advanced modes, guided property examples, required markers, and validation that separates Schema.org validity from Google requirements and recommendations.",
      },
      {
        kind: "improvement",
        text: "Bulk SEO Editor adds inline title, description, robots, canonical and focus-keyword editing with filters, review-before-save, conflict protection, change history and undo, and safeguarded CSV import/export. A bulk noindex setting bug is fixed.",
      },
      {
        kind: "improvement",
        text: "Video sitemap discovery recognizes YouTube and Vimeo in Embed blocks and pasted links, uses YouTube thumbnails, skips videos without thumbnails, and does not guess third-party publication dates.",
      },
      {
        kind: "improvement",
        text: "Responsive and accessibility refinements consolidate breakpoints and improve visible focus, touch-target sizing, reduced-motion and forced-colours handling. The report describes automated spot checks, not a full WCAG audit.",
      },
      {
        kind: "compatibility",
        text: "The supplied report records WordPress 7.1.5, PHP 8.3 and SQLite testing on a sandbox, including clean install, schema 7→8 upgrade, editor workflows and responsive checks. This is not production-host testing; PHP 7.4 received only a static syntax scan, and WooCommerce, builders, multilingual plugins, real phones and Safari/Firefox were not tested.",
      },
    ],
  },
  {
    version: "2.26.0",
    date: "2026-11-19",
    title: "PublishRank SEO 2.26.0 — Schema Studio and deeper local SEO",
    summary:
      "Build reusable structured-data templates with Schema Studio, validate schema against the current vocabulary, and manage up to 50 Local SEO locations. The release also improves previews, onboarding, accessibility and language handling.",
    minimumWp: "6.3",
    minimumPhp: "7.4",
    testedUpTo: "7.1",
    changes: [
      {
        kind: "feature",
        text: "Schema Studio provides templates for 246 catalogued Schema.org types, with conditions, dynamic WordPress and business fields, reusable assignments, import/export, revision restore and a live JSON-LD preview. Built-in templates are off by default, so existing output does not change unless enabled.",
      },
      {
        kind: "feature",
        text: "Schema diagnostics check pages or pasted JSON-LD for syntax, unknown types and properties, value types, URLs, dates, nesting, duplicates and disconnected references. Schema.org validity is reported separately from Google's rich-result requirements.",
      },
      {
        kind: "feature",
        text: "Local SEO supports up to 50 locations, each with its own page, business details, opening hours and LocalBusiness entity connected to the parent organization.",
      },
      {
        kind: "improvement",
        text: "Live previews now show WooCommerce Product and ProductGroup output, the real breadcrumb parent pages, and desktop/mobile sign-in layouts. The dashboard trend line represents publishing activity from the previous 14 days.",
      },
      {
        kind: "fix",
        text: "Unicode-aware word counts and article-language detection improve structured data and Markdown/AI output for Arabic, Urdu and other non-Latin content. Heading checks now detect skipped, empty and repeated headings.",
      },
      {
        kind: "fix",
        text: "The first-install setup wizard now saves a private sign-in address and explains the 10-minute confirmation window. Fixes also cover sitemap exclusions, WooCommerce structured data, schema diagnostics and PHP 8.4 notices.",
      },
      {
        kind: "compatibility",
        text: "The supplied 2.26.0 reports document local tests on WordPress 7.1.5, PHP 8.4 and SQLite; the Local SEO registry report records 134 of 134 business types passing. Multisite, MySQL/MariaDB and other PHP versions are listed as not tested.",
      },
    ],
  },
  {
    version: "2.25.1",
    date: "2026-11-17",
    title: "PublishRank SEO 2.25.1 — safer site operations and publishing tools",
    summary:
      "Rebuilt Traffic Guard, 249-country controls, FAQ collections, Source Directory, SEO Inspector and validated custom schema. Production-ready and free to use; all features have been tested on real websites by PublishRank Community with no errors reported.",
    minimumWp: "6.3",
    minimumPhp: "7.4",
    testedUpTo: "7.1",
    changes: [
      {
        kind: "feature",
        text: "Traffic Guard rebuilt with Monitor and Enforce modes, four protection levels, a 10-condition AND/OR rule builder, test mode, temporary blocks, rate limiting, bot classification, DNS-verified search-crawler exemptions, searchable event logs, CSV export and a step-by-step rule tester.",
      },
      {
        kind: "feature",
        text: "Country controls use a searchable 249-entry ISO 3166-1 database in Traffic Guard and Access Shield. Country is accepted only from trusted server or configured proxy sources; unknown locations are allowed by default.",
      },
      {
        kind: "feature",
        text: "The PublishRank FAQ block supports accordion and list layouts, templates, reorder and bulk-edit tools, search and expand controls, accessible previews and reusable categorized collections with JSON import/export and shortcodes.",
      },
      {
        kind: "feature",
        text: "Source Directory lets newsroom teams maintain their own sources and editorial labels, then see matches, warnings and suggestions in the block editor. Labels are user-defined; the plugin does not certify sources or change article text automatically.",
      },
      {
        kind: "feature",
        text: "SEO Inspector previews search and social cards and checks status, canonicals, robots, headings, language and JSON-LD entities. Its external-page redirect checks stay on the same website and refuse cross-host redirects.",
      },
      {
        kind: "feature",
        text: "Custom JSON-LD blocks accept one validated schema.org object, with checks for valid types, HTTPS URLs, markup, duplicate site-wide types and disallowed graph structures.",
      },
      {
        kind: "feature",
        text: "Access Shield adds a sign-in page designer with a live preview and contrast warning. The private sign-in address is no longer exposed in public page-preloading rules; existing sign-in settings are retained.",
      },
      {
        kind: "improvement",
        text: "Update notices, News & What's New indicators and question-mark help icons are refined. Announcements for a version already installed are hidden and no longer counted as unread.",
      },
      {
        kind: "security",
        text: "This release fixes a private sign-in URL leak, prevents SEO Inspector from following redirects to another host, removes deleted script/style contents from FAQ answers and corrects the Traffic Guard probe pattern.",
      },
      {
        kind: "fix",
        text: "Access Shield no longer rejects ordinary searches containing the words union select; genuine injection payload checks remain. Firewall refusals now appear in Traffic Guard events with a reference.",
      },
      {
        kind: "compatibility",
        text: "The delivery verification report records 409 checks with zero failures on WordPress 7.1.4 and PHP 8.3.36 using SQLite. All features have also been tested on real websites by PublishRank Community, with no errors reported. The report documents its specific environment and combinations it did not cover.",
      },
    ],
  },
  {
    version: "2.25.0",
    date: "2026-11-16",
    title: "PublishRank 2.25.0 — enterprise hardening",
    summary:
      "Stronger theme masking, verifiable Access Shield protection, a Publishing Desk for newsrooms, deeper SEO checks, per-feature access rules and an in-plugin News & What's New screen.",
    minimumWp: "6.3",
    minimumPhp: "7.4",
    testedUpTo: "7.1",
    changes: [
      {
        kind: "feature",
        text: "Theme masking at the Maximum level rewrites theme identifiers in page HTML and in the served CSS and JavaScript, removes theme credits and source-map references, and replaces version strings with content hashes.",
      },
      {
        kind: "feature",
        text: "Fingerprint scanner rates each page Protected, Partial or Review and lists any remaining theme traces.",
      },
      {
        kind: "feature",
        text: "Feature access rules: administrators choose which roles and individual users can use each PublishRank feature.",
      },
      {
        kind: "feature",
        text: "The PublishRank logo now syncs with the WordPress Site Logo and Site Icon, alongside the site title, tagline and description.",
      },
      {
        kind: "feature",
        text: "Access Shield live verification probes the site the way an anonymous visitor would and produces a signed, tamper-evident report (admin screen, REST and WP-CLI).",
      },
      {
        kind: "feature",
        text: "Publishing Desk: live duplicate-headline warning in the block and Classic editors, missed-schedule detection with automatic publishing, a freshness column, Google News diagnostics and publishing velocity.",
      },
      {
        kind: "feature",
        text: "Fifteen advanced SEO and trust checks join the single article score, including snippet readiness, outdated years, weak alt text, unsafe affiliate links, attribution and mixed content.",
      },
      {
        kind: "feature",
        text: "News & What's New screen inside PublishRank shows official announcements and release notes from this website, with read and dismissed states.",
      },
      {
        kind: "improvement",
        text: "Sitemap shards rebuild individually: publishing or editing a post rebuilds only the 50,000-URL file that contains it. Checked on a 200,000-post test site.",
      },
      {
        kind: "improvement",
        text: "Small PublishRank settings load in one query per request on sites without a persistent object cache, cutting the plugin's own database queries on a test page from about 96 to between 2 and 6.",
      },
      {
        kind: "improvement",
        text: "Large configuration-history snapshots are read only on admin screens, never on public pages.",
      },
      {
        kind: "security",
        text: "Password policy for privileged roles: minimum length, strength rules and an optional breached-password check that sends only the first five characters of a SHA-1 hash.",
      },
      {
        kind: "security",
        text: "Optional limit on simultaneous sign-ins and automatic sign-out after inactivity for privileged accounts.",
      },
      {
        kind: "security",
        text: "News & What's New accepts only validated JSON from this website over verified HTTPS; nothing about your site is sent and the feed can never change settings or install code.",
      },
      {
        kind: "fix",
        text: "Access Shield self-tests no longer add simulated attacks to the security log or trigger alerts.",
      },
      {
        kind: "compatibility",
        text: "Requires WordPress 6.3 and PHP 7.4 or later; tested up to WordPress 7.1 on PHP 8.3.",
      },
    ],
  },
  {
    version: "2.24.0",
    date: null,
    title: "PublishRank 2.24.0 — commerce and analytics",
    summary:
      "Rebuilt WooCommerce SEO, first-party visitor analytics, Access Shield login analytics and the first Theme SEO & masking release.",
    minimumWp: "6.3",
    minimumPhp: "7.4",
    testedUpTo: "7.1",
    changes: [
      {
        kind: "feature",
        text: "WooCommerce SEO rebuilt with a tabbed screen, richer Google product data, a product tab, templates, store rules, a product audit and a key-protected Merchant Center / Meta feed.",
      },
      {
        kind: "feature",
        text: "Cookie-free first-party visitor analytics with traffic sources, devices, live visitors and Search Console data side by side.",
      },
      {
        kind: "feature",
        text: "Access Shield analytics: login activity, attack countries, targeted usernames and an attack heatmap.",
      },
      {
        kind: "feature",
        text: "Theme SEO & masking removes duplicate SEO tags printed by themes and can hide the theme name from page source.",
      },
      { kind: "fix", text: "The dashboard no longer crashes on a removed 404 log call." },
      {
        kind: "improvement",
        text: "WP Private Login settings move into Access Shield, which now owns the private login address.",
      },
    ],
  },
  {
    version: "2.23.0",
    date: null,
    title: "PublishRank 2.23.0 — security and scale",
    summary:
      "Access Shield, AI search visibility, the Schema Library, 404 Monitor v2, Redirect Engine v2, Newsroom v2 and verified large-site sitemaps.",
    minimumWp: "6.3",
    minimumPhp: "7.4",
    testedUpTo: "6.9",
    changes: [
      {
        kind: "security",
        text: "Access Shield: custom login address, lockouts, CAPTCHA, two-factor sign-in, XML-RPC and REST hardening and a tamper-evident security log.",
      },
      {
        kind: "feature",
        text: "AI search visibility: per-bot crawler control, verified AI-bot log, Markdown delivery and a citation tracker.",
      },
      { kind: "feature", text: "Schema Library with eighteen additional schema types." },
      {
        kind: "improvement",
        text: "404 Monitor v2 and Redirect Engine v2 with indexed storage built for very large sites.",
      },
      {
        kind: "improvement",
        text: "Sitemaps verified on 120,000 posts with exact counts, no duplicates and ETag / 304 support.",
      },
      {
        kind: "feature",
        text: "Granular roles and permissions with a permission matrix, presets and per-user overrides.",
      },
    ],
  },
  {
    version: "2.21.0",
    date: null,
    title: "PublishRank 2.21.0 — editor, commerce and site operations",
    summary:
      "A movable SEO editor window, one consistent score, the RSS Feeds screen, Site Navigation SEO, WooCommerce controls and redirect improvements.",
    minimumWp: "6.3",
    minimumPhp: "7.4",
    testedUpTo: "6.8",
    changes: [
      {
        kind: "feature",
        text: "Movable SEO editor window for the block and Classic editors, with a bottom sheet on phones.",
      },
      {
        kind: "improvement",
        text: "One SEO score shared by the editor, toolbar, post list, score page, Insights and audits.",
      },
      {
        kind: "feature",
        text: "RSS Feeds screen with attribution lines, a news feed and validation.",
      },
      { kind: "feature", text: "Site Navigation SEO for your important pages." },
      { kind: "improvement", text: "404 Monitor screen and redirect import, export and tracing." },
    ],
  },
];

function firstRelease(): Release {
  const first = releases[0];
  if (!first) throw new Error("releases must contain at least one release");
  return first;
}

export const latestRelease = firstRelease();

/** Change texts for one version (empty when the version is not listed). */
export function releaseChangeTexts(version: string): string[] {
  return releases.find((r) => r.version === version)?.changes.map((c) => c.text) ?? [];
}

/** URL-safe anchor for a release on the What's New page, e.g. "v2-25-0". */
export function releaseAnchor(version: string): string {
  return `v${version.replace(/[^0-9a-z]+/gi, "-")}`;
}
