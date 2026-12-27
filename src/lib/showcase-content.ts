import {
  CURRENT_RELEASE,
  DOWNLOAD_URL,
  REPO_URL,
  SITE_DESCRIPTION,
  SITE_URL,
  UMARJAUM_URL,
  DOWNLOAD_FILE,
} from "@/lib/site";
import { featuredProductScreenshots } from "@/lib/product-screenshots";

export const screenshots = featuredProductScreenshots;

export const brandCards = [
  {
    src: "/brand/publishrank-hero-banner.jpg",
    title: "PublishRank 3.2 — every screen fits a phone",
    alt: "PublishRank 3.2 banner: installed from the ZIP, 12-step Setup Wizard, Site Navigation with your own names, Schema Studio with 75 templates, Smart Coach in the editor, 14 languages right-to-left and on phone screens",
    width: 1920,
    height: 360,
  },
  {
    src: "/brand/publishrank-features-showcase.jpg",
    title: "SEO tools across your WordPress site",
    alt: "PublishRank WordPress SEO feature cards for sitemaps, structured data and technical discovery",
    width: 1600,
    height: 912,
  },
  {
    src: "/brand/publishrank-og-share-card.jpg",
    title: "Built for WordPress site teams",
    alt: "PublishRank SEO for WordPress, with technical, business and editorial tools.",
    width: 1200,
    height: 640,
  },
  {
    src: "/brand/publishrank_logo_landscape.jpg",
    title: "PublishRank logo",
    alt: "White PublishRank P mark and wordmark on a burgundy background",
    width: 1600,
    height: 640,
    imageClassName: "aspect-video w-full bg-ink object-contain",
  },
  {
    src: "/brand/publishrank_favicon_square.png",
    title: "PublishRank brand mark",
    alt: "White PublishRank P monogram centered on a burgundy rounded square",
    width: 1024,
    height: 1024,
    imageClassName: "aspect-video w-full bg-card object-contain",
  },
  {
    src: "/brand/wordpress_menu_icon_white_256.png",
    title: "WordPress menu icon",
    alt: "White PublishRank P monogram for WordPress navigation menus, displayed on a dark background",
    width: 256,
    height: 256,
    imageClassName: "aspect-video w-full bg-ink p-12 object-contain",
  },
] as const;

// Photos hotlinked from Unsplash (free under the Unsplash License). `fallback` is used if one fails to load.
const u = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=75`;
export const showcasePhotos = [
  {
    src: u("1504711434969-e33886168f5c"),
    title: "Stories that deserve to be found",
    alt: "Reading the news",
  },
  {
    src: u("1460925895917-afdab827c52f"),
    title: "Search performance, understood",
    alt: "Laptop displaying analytics charts",
  },
  {
    src: u("1522071820081-009f0129c71c"),
    title: "Editorial teams in one workflow",
    alt: "Team collaborating around laptops",
  },
  {
    src: u("1432821596592-e2c18b78144f"),
    title: "Writers first, technical second",
    alt: "Writing in a notebook at a desk",
  },
] as const;
export const photoFallback = "/brand/publishrank-features-showcase.jpg";

export const faqs = [
  {
    q: "What does PublishRank do for WordPress search visibility?",
    a: "PublishRank gives WordPress site teams controls for SEO titles, descriptions, canonical and robots directives, structured data, XML and News sitemaps, redirects, and technical checks. Search engines decide what to crawl, index and rank.",
  },
  {
    q: "What changed in PublishRank 2.28.0?",
    a: "The admin menu and block-editor SEO panel are shorter. A one-save Minor edit option preserves the modified date for typo fixes on published content. Users without the Edit SEO permission now see read-only SEO fields in the block editor.",
  },
  {
    q: "How does Minor edit work?",
    a: "Minor edit applies to one save of a published post in either editor. It keeps the last real modified date, never changes the publication date, is skipped if the headline, date or status changes, and records who used it and when.",
  },
  {
    q: "Which WordPress and PHP versions does 2.28.0 list?",
    a: "The package requires WordPress 6.3 or later and PHP 7.4 or later. It lists WordPress 7.1 as tested up to. The supplied test note reports targeted WordPress 7.2, PHP 8.4 and SQLite checks; PHP 7.4, MySQL/MariaDB and the owner's live site were not verified.",
  },
  {
    q: "Does the 2.28.0 test note establish general WordPress 7.2 compatibility?",
    a: "No. It describes a targeted sandbox run with WordPress 7.2, PHP 8.4 and SQLite. The package still lists tested up to WordPress 7.1.",
  },
  {
    q: "Who can use PublishRank?",
    a: "PublishRank is a free, open-source WordPress SEO plugin for businesses, stores, service providers, blogs, creators, publishers and newsrooms. Newsroom workflows are optional.",
  },
  {
    q: "Can PublishRank run with another SEO plugin?",
    a: "Yes, but assign one plugin to manage each output type, such as titles, canonicals, schema and sitemaps. Check a public page for duplicate output after changing settings.",
  },
  {
    q: "Does PublishRank guarantee indexing, rankings or rich results?",
    a: "No. Metadata, schema and sitemaps provide technical signals, but search engines control crawling, indexing, ranking and rich-result display. PublishRank does not guarantee traffic or Google News inclusion.",
  },
  {
    q: "How do I install or update PublishRank?",
    a: `Download ${DOWNLOAD_FILE}, then use Plugins → Add New → Upload Plugin in WordPress. Install and activate the ZIP, follow the illustrated guide at ${SITE_URL}/install, and test updates on a staging copy first.`,
  },
  {
    q: "Where can I get the source and release history?",
    a: `The current plugin ZIP is ${DOWNLOAD_FILE}. The GitHub repository contains the source and release assets, and the WordPress.org listing is available from the site navigation.`,
  },
  {
    q: "Where can I find installation help?",
    a: `Use the illustrated installation guide at ${SITE_URL}/install and the documentation linked from the PublishRank site. For release-specific changes, read the current changelog and release report.`,
  },
] as const;

export const faqSchema = {
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export const softwareSchema = {
  "@type": "SoftwareApplication",
  "@id": `${SITE_URL}/#software`,
  name: "PublishRank SEO for WordPress",
  alternateName: "PublishRank SEO",
  url: SITE_URL,
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "WordPress SEO plugin",
  operatingSystem: "WordPress",
  softwareVersion: CURRENT_RELEASE,
  isAccessibleForFree: true,
  description: SITE_DESCRIPTION,
  downloadUrl: DOWNLOAD_URL,
  releaseNotes: `${REPO_URL}/releases/tag/v${CURRENT_RELEASE}`,
  creator: { "@id": `${UMARJAUM_URL}/#person`, name: "Muhammad Umar Jabbar", url: UMARJAUM_URL },
  publisher: {
    "@id": `${SITE_URL}/#organization`,
    name: "PublishRank SEO for WordPress",
    url: SITE_URL,
  },
  featureList: [
    "Traffic Guard site protection and event review",
    "FAQ block and reusable collections",
    "Source Directory for editorial teams",
    "SEO Inspector and schema validation",
    "News and XML sitemaps",
    "Connected JSON-LD schema",
    "SEO metadata and social previews",
    "Redirects and 404 monitoring",
    "Newsroom editorial workflows",
    "Crawl optimization and robots controls",
  ],
  sameAs: [REPO_URL, UMARJAUM_URL, "https://wordpress.org/plugins/publishrank/"],
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  image: `${SITE_URL}/brand/publishrank-og-share-card.jpg`,
};
