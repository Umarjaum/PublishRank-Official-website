export type ProductScreenshot = {
  src: string;
  title: string;
  text: string;
  alt: string;
  width: number;
  height: number;
  /** Plugin version the screen was captured on. */
  version: string;
};

export type ProductScreenshotGroup = {
  id: string;
  title: string;
  description: string;
  screenshots: ProductScreenshot[];
};

export const SCREENSHOT_VERSION = "2.26.0";

/** Real 2.26.0 interface captures from the local WordPress test site (1280×900, demo data). */
const current = (filename: string, title: string, text?: string): ProductScreenshot => ({
  src: `/media/screens/publishrank-${SCREENSHOT_VERSION}/${filename}.jpg`,
  title,
  text:
    text ?? `Actual ${title} screen from the PublishRank ${SCREENSHOT_VERSION} WordPress admin.`,
  alt: `PublishRank ${title} screen captured on a local WordPress test site with demo content.`,
  width: 1280,
  height: 900,
  version: SCREENSHOT_VERSION,
});

const v320 = (filename: string, title: string, text: string, width: number, height: number): ProductScreenshot => ({
  src: `/media/screens/publishrank-3.2.0/${filename}.jpg`,
  title,
  text,
  alt: `PublishRank ${title} screen from the PublishRank 3.2.0 recording on a real WordPress site.`,
  width,
  height,
  version: "3.2.0",
});

const v300 = (path: string, title: string, text: string, width: number, height: number): ProductScreenshot => ({
  src: `/media/screens/publishrank-3.0.0/${path}.png`,
  title,
  text,
  alt: `PublishRank ${title} 3.0.0 interface capture from a local WordPress test site with demo content.`,
  width,
  height,
  version: "3.0.0",
});

export const productScreenshotGroups: ProductScreenshotGroup[] = [
  {
    id: "verified-3-0",
    title: "Verified 3.0.0 interface captures",
    description:
      "Real desktop, phone, editor and frontend captures from the PublishRank 3.0.0 WordPress 7.2 / PHP 8.3 / SQLite verification environment.",
    screenshots: [
      v300("admin/publishrank-seo-dashboard", "Dashboard", "The 3.0.0 dashboard with live PublishRank status cards and the Aurora navigation.", 1280, 1800),
      v300("admin/publishrank-onboarding", "Setup Wizard", "The 3.0.0 setup and onboarding interface in the WordPress administrator.", 1280, 1800),
      v300("admin/publishrank-image-optimizer", "Image Optimizer", "Media optimization tools and image delivery settings.", 1280, 1800),
      v300("admin/publishrank-schema-studio", "Schema Studio", "Schema Studio templates and structured-data editing.", 1280, 1800),
      v300("admin/publishrank-media-links", "Media Link Manager", "Media URL, reference and host-management tools.", 1280, 1800),
      v300("admin/block-editor", "Block Editor", "PublishRank controls alongside the WordPress block editor.", 1440, 1800),
      v300("admin/phone-publishrank-seo-dashboard", "Phone dashboard", "The responsive WordPress administrator dashboard at 390 pixels.", 390, 844),
      v300("admin/phone-publishrank-breadcrumbs", "Phone breadcrumbs", "Breadcrumb settings and preview at a mobile viewport.", 390, 844),
      v300("front/article-desktop", "Desktop article", "PublishRank breadcrumbs and frontend controls on a real article layout.", 1280, 1800),
      v300("front/phone-article-top", "Phone article", "Frontend article layout checked at a 390-pixel viewport.", 390, 844),
      v300("front/faq-glass", "FAQ block", "Accessible FAQ presentation with the Glass design.", 1280, 900),
      v300("front/toc-glass", "Table of contents", "Frontend table-of-contents block with the Glass design.", 1280, 900),
    ],
  },
  {
    id: "new-in-3-2",
    title: "New in 3.2.0",
    description:
      "Real 3.2.0 screens from the recording: the 12-step Setup Wizard, Smart Coach in the Classic Editor, Schema Studio on a phone, and Site Navigation and the Wizard in Urdu and Arabic (right-to-left).",
    screenshots: [
      v320(
        "publishrank-dashboard",
        "Dashboard",
        "The PublishRank dashboard in the current design, with real site data.",
        1280,
        720,
      ),
      v320(
        "publishrank-setup-wizard-site-type",
        "Setup Wizard — site type",
        "Step 4 of 12: choose the kind of website. Recommended settings apply only if you tick the box.",
        1366,
        1800,
      ),
      v320(
        "publishrank-smart-coach-classic",
        "Smart Coach in the Classic Editor",
        "What searchers want, a headline check and next steps most important first — running entirely on your own site.",
        830,
        1230,
      ),
      v320(
        "publishrank-schema-studio-phone",
        "Schema Studio on a phone",
        "Ready-made templates in Simple and Advanced modes at 390 pixels wide, with no sideways scrolling.",
        390,
        844,
      ),
      v320(
        "publishrank-site-navigation-ur",
        "Site Navigation in Urdu",
        "Right-to-left Site Navigation with your own names for pages.",
        1366,
        900,
      ),
      v320(
        "publishrank-setup-wizard-ar",
        "Setup Wizard in Arabic",
        "The Setup Wizard in Arabic (right-to-left), part of 14 languages.",
        1366,
        900,
      ),
      v320(
        "publishrank-3-2-recording-sheet",
        "PublishRank 3.2 recording",
        "Installation to daily use on a real WordPress site, with captions: Wizard schema step, Site Navigation with your own names, Schema Studio type chooser, automatic year, Access Shield and languages.",
        1440,
        1080,
      ),
    ],
  },
  {
    id: "new-in-2-26",
    title: "Historical captures · 2.26.0",
    description:
      "Schema Studio, detailed diagnostics, Local SEO locations, the refreshed dashboard and onboarding.",
    screenshots: [
      current(
        "publishrank-schema-studio",
        "Schema Studio",
        "Build and preview reusable structured-data templates.",
      ),
      current(
        "publishrank-seo-inspector",
        "SEO Inspector",
        "Review page signals and structured data.",
      ),
      current(
        "publishrank-local-seo",
        "Local SEO",
        "Manage business profiles and multiple locations.",
      ),
      current(
        "publishrank-seo-dashboard",
        "SEO dashboard",
        "Review publishing activity and site status.",
      ),
      current(
        "publishrank-onboarding",
        "Setup wizard",
        "Configure a site with the updated onboarding flow.",
      ),
      current(
        "publishrank-seo-diagnostics",
        "Schema diagnostics",
        "Inspect structured-data errors and warnings.",
      ),
    ],
  },
  {
    id: "dashboard-access",
    title: "Dashboard, access & publishing",
    description:
      "Feature controls, security, publishing workflows, documentation and verification.",
    screenshots: [
      current("publishrank-access-shield", "Access Shield"),
      current("publishrank-modules", "Feature modules"),
      current("publishrank-roles", "Roles and permissions"),
      current("publishrank-publisher-toolkit", "Publisher Toolkit"),
      current("publishrank-publishing-desk", "Publishing Desk"),
      current("publishrank-documentation", "Documentation and help"),
      current("publishrank-verification", "Site verification"),
    ],
  },
  {
    id: "search-discovery",
    title: "Search & discovery",
    description: "Sitemaps, schema, search integrations, feeds and crawler-facing controls.",
    screenshots: [
      current("publishrank-sitemap-health", "Sitemap hub"),
      current("publishrank-schema", "Schema markup"),
      current("publishrank-search-console", "Google Search Console"),
      current("publishrank-google-preferred-sources", "Google Preferred Sources"),
      current("publishrank-site-navigation", "Site navigation"),
      current("publishrank-breadcrumbs", "Breadcrumbs"),
      current("publishrank-feeds", "RSS and JSON feeds"),
      current("publishrank-indexnow", "IndexNow"),
      current("publishrank-baidu", "Baidu"),
      current("publishrank-llms-txt", "llms.txt"),
    ],
  },
  {
    id: "content-commerce",
    title: "Content, commerce & social",
    description:
      "On-page checks, author expertise, image tools, WooCommerce and publishing channels.",
    screenshots: [
      current("publishrank-seo-score", "SEO score"),
      current("publishrank-author-expertise", "Author expertise"),
      current("publishrank-seo-internal-links", "Internal links"),
      current("publishrank-link-intelligence", "Link intelligence"),
      current("publishrank-woocommerce", "WooCommerce SEO"),
      current("publishrank-image-optimizer", "Image optimizer"),
      current("publishrank-crawl-optimization", "Crawl optimization"),
      current("publishrank-ai-visibility", "AI visibility"),
      current("publishrank-mastodon", "Mastodon"),
    ],
  },
  {
    id: "measure-maintain",
    title: "Measure, protect & maintain",
    description: "Analytics, diagnostics, traffic controls, redirects and configuration history.",
    screenshots: [
      current("publishrank-analytics", "Analytics"),
      current("publishrank-insights", "Insights"),
      current("publishrank-seo-404", "404 monitor"),
      current("publishrank-seo-config-history", "Configuration history"),
      current("publishrank-seo-portability", "SEO portability"),
      current("publishrank-seo-redirects", "Redirects"),
      current("publishrank-seo-robots", "Robots.txt"),
      current("publishrank-theme-seo", "Theme SEO"),
      current("publishrank-traffic-guard", "Traffic Guard"),
    ],
  },
  {
    id: "newsroom",
    title: "Newsroom",
    description: "The editorial workspace, planning board, calendar, activity and team settings.",
    screenshots: [
      current("uj-newsroom", "Newsroom workspace"),
      current("uj-newsroom-board", "Newsroom planning board"),
      current("uj-newsroom-calendar", "Newsroom calendar"),
      current("uj-newsroom-activity", "Newsroom activity"),
      current("uj-newsroom-notifications", "Newsroom notifications"),
      current("uj-newsroom-roles", "Newsroom roles"),
      current("uj-newsroom-settings", "Newsroom settings"),
    ],
  },
  {
    id: "help-updates",
    title: "Help & updates",
    description: "Release announcements and the overall PublishRank interface.",
    screenshots: [
      current("publishrank-whats-new", "What’s new"),
      current("publishrank", "PublishRank overview"),
    ],
  },
];

export const allProductScreenshots = productScreenshotGroups.flatMap((group) => group.screenshots);

const featuredFilenames = [
  "publishrank-seo-dashboard.png",
  "publishrank-schema-studio.png",
  "publishrank-image-optimizer.png",
  "phone-publishrank-seo-dashboard.png",
  "block-editor.png",
];

export const featuredProductScreenshots = featuredFilenames.map((filename) => {
  const found = allProductScreenshots.find((image) => image.src.endsWith(`/${filename}`));
  if (!found) throw new Error(`Missing featured PublishRank screenshot: ${filename}`);
  return found;
});
