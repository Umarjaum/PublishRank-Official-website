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
    q: "🤔 Why does Google still ignore my perfectly good page?",
    a: "Usually the page itself is fine — the signals around it are missing or contradictory. PublishRank puts titles, descriptions, canonicals, robots directives, structured data, XML and News sitemaps, redirects and technical checks in one place so you can see exactly what your site publishes. What Google then crawls, indexes and ranks stays Google's decision — but at least the mystery becomes inspectable.",
  },
  {
    q: "🤯 What is Smart Coach — and does it secretly send my drafts somewhere?",
    a: "No secret, and nothing leaves your site. Smart Coach lives in the block and Classic Editor, tells you what a searcher most likely wants for your focus keyword and whether the article actually delivers it, checks your headline, and lists next steps most important first with why and how. It runs entirely on your own WordPress site — no account, no key, no text sent to any service.",
  },
  {
    q: "😲 Wait — my page names turned into “Sample”?!",
    a: "That bug is real, and 3.2.0 fixes it. Custom names in Site Navigation and Article schema were being replaced by “Sample” in previews and published structured data. Now the name you type appears in the preview and on the live page, in both Simple and Advanced Schema Studio modes. Site Navigation was also rebuilt: several groups, custom links, drag-and-drop, two levels, duplicate/invalid address checks and a live preview.",
  },
  {
    q: "🎉 Will my copyright footer update itself for 2027?",
    a: "Yes — that is exactly what automatic year does. Copyright notices and year tokens follow the current year, so your footer rolls into 2027 on its own. Publication years and historical dates are never touched, and you can switch it off any time.",
  },
  {
    q: "🗺️ 134 business types… is that a typo?",
    a: "No typo. PublishRank ships 134 selectable Local SEO business profiles across 14 niches — restaurants, clinics, hotels, shops, venues, schools and more — each mapped to the right LocalBusiness schema type with fields shaped around that trade: hours, services, areas served, menus, check-in details, brands and beyond. They are profile options, not 134 separate Schema.org classes, and the structured data describes your business without promising rankings.",
  },
  {
    q: "🔒 Can two SEO plugins share one site without a fight?",
    a: "They can — if you assign one plugin to own each output type: titles, canonicals, schema, sitemaps. Duplicate tags are where the fights start. PublishRank makes ownership visible in the dashboard, and you can check any public page afterwards for duplicate output. Migration importers for other major SEO plugins are included when you switch.",
  },
  {
    q: "🕵️ What changed in PublishRank 2.28.0 — and why does it still matter?",
    a: "It quietly fixed everyday editor annoyances: a shorter admin menu and block-editor panel, a one-save Minor edit that preserves the modified date for typo fixes on published posts, and read-only SEO fields with a clear explanation for users without the Edit SEO permission. Those safeguards still ship in 3.2.0.",
  },
  {
    q: "✍️ How does Minor edit work — and what stops it being abused?",
    a: "Minor edit applies to one save of a published post in either editor. It keeps the last real modified date, never changes the publication date, is skipped automatically if the headline, date or status changes, and records who used it and when. Small fix, honest timestamps.",
  },
  {
    q: "⚙️ Which WordPress and PHP versions does 3.2.0 need — and what about WordPress 7.2?",
    a: "PublishRank 3.2.0 requires WordPress 6.3 or later and PHP 7.4 or later, and lists tested up to WordPress 7.1. Earlier release notes report targeted WordPress 7.2, PHP 8.4 and SQLite sandbox checks, but that targeted run does not establish general WordPress 7.2 compatibility — the package still lists tested up to WordPress 7.1, and PHP 7.4, MySQL/MariaDB and the owner's live site were not verified in those reports.",
  },
  {
    q: "🏆 So… will PublishRank put me at #1 on Google?",
    a: "Honest answer: no plugin can promise that — and anyone who does is selling suspense, not SEO. PublishRank prepares the on-site signals search engines read: metadata, connected schema, sitemaps, redirects and technical hygiene. Crawling, indexing, ranking and rich results remain entirely under search-engine control, and Google News inclusion is never guaranteed. What you gain is control you can inspect, instead of hope.",
  },
  {
    q: "🚀 How do I install it — and where is the proof it works?",
    a: `Download ${DOWNLOAD_FILE}, then Plugins → Add New → Upload Plugin in WordPress, install and activate. The illustrated step-by-step guide at ${SITE_URL}/install walks through every screen, and the 7m 45s captioned demo on this site shows the Setup Wizard, Smart Coach, Schema Studio and the Arabic right-to-left interface before you install anything. Test updates on a staging copy first. Source and release history live on GitHub and the WordPress.org listing.`,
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
