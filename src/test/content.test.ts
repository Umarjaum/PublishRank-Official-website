import { existsSync } from "node:fs";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { contactSchema } from "@/lib/contact-schema";
import { featureCatalog, featureCount } from "@/lib/feature-catalog";
import { editorialArticleSchema, newsArticles } from "@/lib/news-content";
import {
  INSTALLATION_SCREENSHOT_BASE_PATH,
  INSTALLATION_SCREENSHOT_VERSION,
  installationSteps,
} from "@/lib/installation-guide";
import { pageSeo } from "@/lib/page-seo";
import { publisherPages } from "@/lib/publisher-content";
import { publisherPageProfiles } from "@/lib/publisher-page-profiles";
import { allProductScreenshots, productScreenshotGroups } from "@/lib/product-screenshots";
import {
  CURRENT_RELEASE,
  DOWNLOAD_URL,
  HOME_SEO_DESCRIPTION,
  SITE_DESCRIPTION,
  SITE_TAGLINE,
} from "@/lib/site";
import { brandCards, faqSchema, faqs, screenshots, softwareSchema } from "@/lib/showcase-content";
import { createNewsSitemapXml } from "@/routes/news-sitemap[.]xml";
import { createSitemapXml } from "@/routes/sitemap[.]xml";

describe("content", () => {
  it("documents the expanded feature catalog and complete Local SEO registry", () => {
    expect(featureCount).toBeGreaterThan(558);
    expect(featureCatalog.every((category) => category.items.length > 0)).toBe(true);
    expect(featureCatalog.some((category) => category.id === "verified-l")).toBe(true);
    const localSeo = featureCatalog.find((category) => category.id === "verified-c");
    expect(localSeo?.items.some((item) => item.includes("134 registry options"))).toBe(true);
    expect(localSeo?.items.some((item) => item.includes("Retail & shopping (30)"))).toBe(true);
  });

  it("points downloads at the versioned 3.2.0 release package", () => {
    expect(DOWNLOAD_URL).toBe("/downloads/PublishRank-3.2.0.zip");
    expect(CURRENT_RELEASE).toBe("3.2.0");
  });

  it("keeps the homepage in visitor sequence: demo, what's new, capabilities, how-to, audiences", () => {
    const home = readFileSync(join(process.cwd(), "src/routes/index.tsx"), "utf8");
    const order = [
      'id="explore-title"',
      'id="demo-title"',
      'id="whats-new-title"',
      'id="controls-title"',
      'id="operating-model-title"',
      'id="audiences-title"',
      'id="screenshots-title"',
      'id="keep-exploring-title"',
    ];
    const positions = order.map((marker) => home.indexOf(marker));
    for (const position of positions) expect(position).toBeGreaterThan(-1);
    expect(positions).toEqual([...positions].sort((a, b) => a - b));
    expect(home).toContain("DEMO_VIDEO_320");
    expect(home).toContain("Automatic year for 2027");
    const shell = readFileSync(join(process.cwd(), "src/components/site-shell.tsx"), "utf8");
    expect(shell.indexOf('"/features"')).toBeLessThan(shell.indexOf('"/website-creation"'));
  });

  it("works as a landing page hub linking visitors to the other pages", () => {
    const home = readFileSync(join(process.cwd(), "src/routes/index.tsx"), "utf8");
    expect(home).toContain('href="#explore"');
    expect(home).toContain("Start exploring PublishRank");
    expect(home).toContain('id="explore"');
    expect(home).toContain("Where would you like to go next?");
    for (const destination of [
      'to: "/features"',
      'to: "/video"',
      'to: "/install"',
      'to: "/documentation"',
      'to: "/changelog"',
      'to: "/download"',
      'to: "/comparisons"',
      'to: "/resources"',
      'to: "/news"',
      'to: "/enterprise"',
      'to: "/support"',
      'to: "/wordpress-org-release"',
      'to="/about"',
      'to="/contact"',
      'to="/website-creation"',
    ]) {
      expect(home).toContain(destination);
    }
    expect(home).toContain('id="keep-exploring"');
    expect(home.indexOf('id="explore-title"')).toBeLessThan(home.indexOf('id="demo-title"'));
    expect(home.indexOf('id="keep-exploring-title"')).toBeGreaterThan(home.indexOf("<FaqSection />"));
  });

  it("renders the comparisons route as a structured visual comparison, not plain text", () => {
    const route = readFileSync(join(process.cwd(), "src/routes/comparisons.tsx"), "utf8");
    expect(route).toContain("ComparisonExperience");
    expect(route).toContain("Jump to the comparison tables");
    expect(route).not.toContain("PublisherPage");
    expect(route).toContain("PublishRank vs Yoast SEO, Rank Math, SEOPress & AIOSEO");
  });

  it("groups comparison features with a verdict, legend and safe-switch guidance", () => {
    const table = readFileSync(join(process.cwd(), "src/components/comparison-table.tsx"), "utf8");
    for (const groupId of ["core-seo", "publishing", "business", "editor", "protection"]) {
      expect(table).toContain(`id: "${groupId}"`);
    }
    for (const label of [
      "Choose by the job — not by the loudest feature list.",
      "How to read this table",
      "Dry run first. Rollback ready. Then switch.",
      "A fair test takes an afternoon.",
      "134 Local SEO business profiles",
      "Schema Aggregator endpoint",
      "Built-in WP Hide Login",
      "Smart Coach in the editor",
      "75 ready-made templates",
      "No plugin guarantees rankings",
    ]) {
      expect(table).toContain(label);
    }
    expect(table).toContain("Yoast SEO");
    expect(table).toContain("Rank Math");
    expect(table).toContain("SEOPress");
    expect(table).toContain("All in One SEO");
    expect(table).not.toContain("planned for PublishRank, not currently available");
    expect(table).toContain("migration workspace previews every field before writing");
  });

  it("keeps comparison tables contained and horizontally scrollable on mobile", () => {
    const table = readFileSync(join(process.cwd(), "src/components/comparison-table.tsx"), "utf8");
    const styles = readFileSync(join(process.cwd(), "src/styles.css"), "utf8");
    expect(table).toContain("mt-5 w-full min-w-0 max-w-full overflow-x-auto");
    expect(table).toContain("min-w-[820px]");
    expect(table).toContain("min-w-0 max-w-full scroll-mt-28");
    expect(table).toContain("mt-12 min-w-0 space-y-14");
    expect(table).not.toContain("mt-12 grid gap-14");
    expect(table).toContain("Swipe sideways on the table to see all five plugins.");
    expect(table).toContain("md:hidden");
    expect(styles).toContain("overflow-x: clip;");
  });

  it("includes a supplied screenshot for every installation guide step", () => {
    expect(INSTALLATION_SCREENSHOT_BASE_PATH).toBe(
      `/media/installation/${INSTALLATION_SCREENSHOT_VERSION}`,
    );
    expect(installationSteps).toHaveLength(14);
    expect(installationSteps[0]?.number).toBe(2);
    expect(installationSteps.at(-1)?.number).toBe(15);
    for (const step of installationSteps) {
      expect(
        existsSync(
          join(
            process.cwd(),
            "public",
            "media",
            "installation",
            INSTALLATION_SCREENSHOT_VERSION,
            step.image,
          ),
        ),
      ).toBe(true);
    }
  });

  it("positions the current product for every WordPress site and business", () => {
    expect(SITE_TAGLINE.toLowerCase()).toContain("every website");
    expect(SITE_DESCRIPTION.toLowerCase()).toContain("free, open-source wordpress seo plugin");
    expect(HOME_SEO_DESCRIPTION.toLowerCase()).toContain("publishrank seo");
    expect(HOME_SEO_DESCRIPTION.toLowerCase()).toContain("wordpress seo plugin");
    expect(publisherPages.features.title.toLowerCase()).toContain("every website");
    expect(publisherPages.features.intro.toLowerCase()).toContain("businesses");
    expect(publisherPages.features.sections[0]?.title.toLowerCase()).toContain(
      "134 business types",
    );
    expect(String(softwareSchema.description).toLowerCase()).not.toContain("in development");
  });

  it("documents WP Hide Login and the Mastodon verification snippet", () => {
    const login = featureCatalog.find((category) => category.id === "login");
    expect(login?.badge).toBeUndefined();
    expect(login?.summary.toLowerCase()).not.toContain("new in");
    const current = featureCatalog.find((category) => category.id === "release-3.2.0");
    expect(current?.badge).toBe("CURRENT · 3.2.0");
    expect(current?.items.join(" ")).toContain("Smart Coach");
    const previous311 = featureCatalog.find((category) => category.id === "release-3.1.1");
    expect(previous311?.badge).toBe("3.1.1");
    expect(previous311?.items.join(" ")).toContain("Action Centre");
    const previous271 = featureCatalog.find((category) => category.id === "release-2.27.1");
    expect(previous271?.badge).toBe("2.27.1");
    expect(previous271?.items.join(" ")).toContain("opaque, non-revealing cache token");
    const previous270 = featureCatalog.find((category) => category.id === "release-2.27.0");
    expect(previous270?.badge).toBe("2.27.0");
    expect(previous270?.items.join(" ")).toContain("News sitemap");
    expect(previous270?.items.join(" ")).toContain("Do Not Track");
    const previous262 = featureCatalog.find((category) => category.id === "release-2.26.2");
    expect(previous262?.badge).toBe("2.26.2");
    expect(previous262?.items.join(" ")).toContain("Classic Editor");
    expect(previous262?.items.join(" ")).toContain("publishrank/v1 REST API");
    expect(previous262?.items.join(" ")).toContain("PHP 7.4 runtime");
    const previous261 = featureCatalog.find((category) => category.id === "release-2.26.1");
    expect(previous261?.badge).toBe("2.26.1");
    expect(previous261?.items.join(" ")).toContain("persistent PublishRank SEO sidebar");
    const previous = featureCatalog.find((category) => category.id === "release-2.26.0");
    expect(previous?.badge).toBe("2.26.0");
    expect(previous?.items.join(" ")).toContain("246 catalogued Schema.org types");
    const release = featureCatalog.find((category) => category.id === "release-2.21.0");
    expect(release?.badge).toBe("2.21.0");
    expect(release?.items).toHaveLength(14);
    expect(release?.items.join(" ")).toContain("Site Navigation SEO");
    const featureText = publisherPages.features.sections
      .flatMap((section) => [section.title, ...section.paragraphs, ...(section.bullets ?? [])])
      .join(" ")
      .toLowerCase();
    expect(featureText).toContain('copyable <link rel="me">');
    expect(featureText).toContain("separate from the shared wordpress settings screen");
  });

  it("publicly highlights Mastodon, Schema Aggregator, llms.txt and the AI rollout", () => {
    const featureText = publisherPages.features.sections
      .flatMap((section) => [section.title, ...section.paragraphs, ...(section.bullets ?? [])])
      .join(" ")
      .toLowerCase();
    expect(featureText).toContain("mastodon");
    expect(featureText).toContain("schema aggregator endpoint");
    expect(featureText).toContain("llms.txt");
    expect(featureText).toContain("rolling out soon");
  });

  it("answers curiosity-led FAQs for the current release without ranking promises", () => {
    const faqText = faqs.map(({ q, a }) => `${q} ${a}`).join(" ");
    expect(faqs.length).toBeGreaterThanOrEqual(10);
    expect(faqText).toContain("Why does Google still ignore my perfectly good page?");
    expect(faqText).toContain("What is Smart Coach");
    expect(faqText).toContain("no text sent to any service");
    expect(faqText).toContain("turned into “Sample”");
    expect(faqText).toContain("automatic year");
    expect(faqText).toContain("134 selectable Local SEO business profiles");
    expect(faqText).toContain("What changed in PublishRank 2.28.0");
    expect(faqText).toContain("How does Minor edit work");
    expect(faqText).toContain("WordPress 6.3 or later and PHP 7.4 or later");
    expect(faqText).toContain("tested up to WordPress 7.1");
    expect(faqText).toContain("WordPress 7.2, PHP 8.4 and SQLite");
    expect(faqText).toContain("does not establish general WordPress 7.2 compatibility");
    expect(faqText).toContain("will PublishRank put me at #1 on Google?");
    expect(faqText).toContain("no plugin can promise that");
    expect(faqText).toContain("remain entirely under search-engine control");
    expect(faqText).not.toContain("guarantee ranking");
    expect(faqText).not.toContain("guaranteed rankings");
  });

  it("publishes FAQPage schema generated from the visible FAQs", () => {
    expect(faqSchema["@type"]).toBe("FAQPage");
    expect(faqSchema.mainEntity).toHaveLength(faqs.length);
    expect(faqSchema.mainEntity[0].name).toBe(faqs[0].q);
    expect(faqSchema.mainEntity[0].acceptedAnswer.text).toBe(faqs[0].a);
    const home = readFileSync(join(process.cwd(), "src/routes/index.tsx"), "utf8");
    expect(home).toContain("faqSchema");
    expect(home).toContain("<FaqSection />");
  });

  it("has complete content and render profiles for every legal page", () => {
    for (const key of [
      "privacy",
      "terms",
      "cookies",
      "disclaimer",
      "security",
      "accessibility",
    ] as const) {
      expect(publisherPages[key].sections.length).toBeGreaterThan(0);
      expect(publisherPageProfiles[key].audience).not.toBe("");
      expect(publisherPageProfiles[key].path).not.toBe("");
      expect(publisherPageProfiles[key].outcome).not.toBe("");
    }
  });

  it("validates contact input", () => {
    const ok = {
      name: "Ada",
      email: "ada@example.com",
      topic: "Bug report",
      message: "This is a long enough message.",
      consent: true,
    };
    expect(contactSchema.safeParse(ok).success).toBe(true);
    expect(contactSchema.safeParse({ ...ok, email: "nope" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...ok, consent: false }).success).toBe(false);
  });

  it("emits absolute canonical and share-image URLs", () => {
    const seo = pageSeo("/features", "Features", "Desc");
    expect(seo.links[0]?.href).toBe("https://publishrankseo.vercel.app/features");
    const meta = seo.meta as Array<Record<string, string>>;
    expect(meta.find((item) => item["property"] === "og:url")?.["content"]).toBe(
      seo.links[0]?.href,
    );
    expect(meta.find((item) => item["property"] === "og:title")?.["content"]).toContain("Features");
    expect(meta.find((item) => item["property"] === "og:description")?.["content"]).toBe("Desc");
    expect(meta.find((item) => item["name"] === "twitter:card")?.["content"]).toBe(
      "summary_large_image",
    );
    expect(meta.find((item) => item["property"] === "og:image")?.["content"]).toMatch(
      /^https:\/\/publishrankseo\.vercel\.app\//,
    );
    expect(meta.find((item) => item["property"] === "og:image:height")?.["content"]).toBe("640");
    const schema = JSON.parse(seo.scripts[0]?.children as string) as {
      "@graph": Array<{ "@type": string }>;
    };
    expect(schema["@graph"].map((node) => node["@type"])).toEqual(
      expect.arrayContaining(["WebPage", "BreadcrumbList"]),
    );
  });

  it("emits story-specific large-image article metadata and NewsArticle schema", () => {
    const article = newsArticles[0];
    expect(article).toBeDefined();
    const seo = pageSeo(`/news/${article!.slug}`, article!.title, article!.dek, {
      ogType: "article",
      image: article!.image,
      imageAlt: article!.imageAlt,
      imageWidth: article!.imageWidth,
      imageHeight: article!.imageHeight,
      publishedTime: article!.published,
      modifiedTime: article!.updated,
      articleSection: article!.category,
      articleAuthor: article!.author,
      extraSchema: [editorialArticleSchema(article!)],
    });
    const meta = seo.meta as Array<Record<string, string>>;
    expect(meta.find((item) => item["property"] === "og:type")?.["content"]).toBe("article");
    expect(meta.find((item) => item["property"] === "og:image")?.["content"]).toBe(
      `https://publishrankseo.vercel.app${article!.image}`,
    );
    expect(meta.find((item) => item["property"] === "og:image:width")?.["content"]).toBe(
      String(article!.imageWidth),
    );
    expect(meta.find((item) => item["property"] === "article:published_time")?.["content"]).toBe(
      article!.published,
    );
    const schema = JSON.parse(seo.scripts[0]?.children as string) as {
      "@graph": Array<{ "@type": string; image?: Array<{ width?: number }> }>;
    };
    expect(schema["@graph"].map((node) => node["@type"])).toContain("NewsArticle");
    expect(
      schema["@graph"].find((node) => node["@type"] === "NewsArticle")?.image?.[0]?.width,
    ).toBe(article!.imageWidth);
  });

  it("publishes the Google Search update briefing with official citations", () => {
    const article = newsArticles.find(
      (item) => item.slug === "google-december-2026-core-update-policy-briefing",
    );
    expect(article?.published).toBe("2026-12-26");
    expect(article?.sources?.map((source) => source.url)).toEqual(
      expect.arrayContaining([
        "https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history",
        "https://developers.google.com/search/docs/ranking/core-updates",
        "https://developers.google.com/search/blog/2026/04/back-button-hijacking",
      ]),
    );
    expect(editorialArticleSchema(article!).citation).toHaveLength(5);
    expect(JSON.stringify(article?.sections)).toContain("23 days and 19 hours");
    expect(JSON.stringify(article?.sections)).toContain("June 15, 2026");
  });

  it("includes only articles published in the previous 48 hours in the News sitemap", () => {
    const article = newsArticles[0]!;
    const publishedAt = Date.parse(`${article.published}T00:00:00Z`);
    expect(createNewsSitemapXml(publishedAt + 24 * 60 * 60 * 1000)).toContain(article.slug);
    const expiredXml = createNewsSitemapXml(publishedAt + 49 * 60 * 60 * 1000);
    expect(expiredXml).not.toContain(article.slug);
    expect(expiredXml).toContain("<urlset");
  });

  it("adds feature explainers as evergreen Articles, not NewsArticle sitemap entries", () => {
    const featureArticles = newsArticles.filter(
      (article) => article.category === "Product features",
    );
    expect(featureArticles).toHaveLength(3);
    for (const article of featureArticles) {
      expect(article.schemaType).toBe("Article");
      expect(article.sections.length).toBeGreaterThan(0);
      expect(article.imageAlt.trim()).not.toBe("");
      expect(editorialArticleSchema(article)["@type"]).toBe("Article");
    }
    const currentNewsSitemap = createNewsSitemapXml(Date.parse("2026-11-02T12:00:00Z"));
    for (const article of featureArticles) {
      expect(currentNewsSitemap).not.toContain(article.slug);
    }
  });

  it("emits editorial dates and a complete dedicated video sitemap entry", () => {
    const xml = createSitemapXml();
    const entries = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((match) => match[1]!);
    const home = entries.find((entry) =>
      entry.includes("<loc>https://publishrankseo.vercel.app/</loc>"),
    );
    expect(home).toBeDefined();
    expect(home).not.toContain("<lastmod>");
    expect(xml).not.toContain("2026-11-06");

    const video = entries.find((entry) =>
      entry.includes("<loc>https://publishrankseo.vercel.app/video</loc>"),
    );
    expect(video).toBeDefined();
    expect(video).toContain("<lastmod>2026-12-27</lastmod>");
    expect(video).toContain(
      "<video:title>PublishRank 3.2.0 demo — Smart Coach, Schema Studio and Setup Wizard</video:title>",
    );
    expect(video).toContain(
      "<video:thumbnail_loc>https://publishrankseo.vercel.app/media/publishrank-3.2.0-demo-poster.jpg</video:thumbnail_loc>",
    );
    expect(video).toContain(
      "<video:content_loc>https://publishrankseo.vercel.app/media/publishrank-3.2.0-demo.mp4</video:content_loc>",
    );
    expect(video).toContain("<video:duration>465</video:duration>");
    expect(video).toContain(
      "<video:publication_date>2026-12-27T17:27:00+00:00</video:publication_date>",
    );
    expect(video).toContain("<video:title>What's new in PublishRank SEO 2.26.0</video:title>");
    expect(video).toContain(
      "<video:thumbnail_loc>https://publishrankseo.vercel.app/media/publishrank-2.26.0-whats-new-poster.jpg</video:thumbnail_loc>",
    );
    expect(video).toContain(
      "<video:content_loc>https://publishrankseo.vercel.app/media/publishrank-2.26.0-whats-new.mp4</video:content_loc>",
    );
    expect(video).toContain("<video:duration>90</video:duration>");
    expect(video).toContain(
      "<video:publication_date>2026-11-20T04:16:00+00:00</video:publication_date>",
    );
    expect(video).toContain(
      "<video:title>PublishRank SEO for WordPress — product introduction</video:title>",
    );
    expect(video).toContain(
      "<video:thumbnail_loc>https://publishrankseo.vercel.app/media/publishrank-introduction-v2-poster.jpg</video:thumbnail_loc>",
    );
    expect(video).toContain(
      "<video:content_loc>https://publishrankseo.vercel.app/media/publishrank-introduction-v2.mp4</video:content_loc>",
    );
    expect(video).toContain("<video:duration>15</video:duration>");
    expect(video).toContain(
      "<video:publication_date>2026-11-12T09:40:29+00:00</video:publication_date>",
    );

    const datedArticle = newsArticles.find((article) => article.updated);
    if (datedArticle) {
      expect(xml).toContain(`<lastmod>${datedArticle.updated}</lastmod>`);
    }
  });

  it("provides descriptive alt text for screenshot and brand-card images", () => {
    expect([...screenshots, ...brandCards].every((image) => image.alt.trim().length > 0)).toBe(
      true,
    );
    expect(screenshots.some((image) => image.src.endsWith("/publishrank-seo-dashboard.png"))).toBe(
      true,
    );
    expect(productScreenshotGroups).toHaveLength(9);
    expect(allProductScreenshots).toHaveLength(69);
    expect(new Set(allProductScreenshots.map((image) => image.src)).size).toBe(69);
    expect(
      allProductScreenshots.every((image) => existsSync(join(process.cwd(), "public", image.src))),
    ).toBe(true);
    // Historical desktop screenshots remain the supplied 2.26.0 captures.
    const historical = allProductScreenshots.filter((image) => image.version === "2.26.0");
    expect(historical).toHaveLength(50);
    expect(
      historical.every(
        (image) =>
          image.src.startsWith("/media/screens/publishrank-2.26.0/") && image.width === 1280 && image.height === 900,
      ),
    ).toBe(true);
    // New 3.2.0 captures carry their real dimensions.
    const current320 = allProductScreenshots.filter((image) => image.version === "3.2.0");
    expect(current320).toHaveLength(7);
    expect(
      current320.every((image) => image.src.startsWith("/media/screens/publishrank-3.2.0/")),
    ).toBe(true);
    const verified300 = allProductScreenshots.filter((image) => image.version === "3.0.0");
    expect(verified300).toHaveLength(12);
    expect(
      verified300.every((image) => image.src.startsWith("/media/screens/publishrank-3.0.0/")),
    ).toBe(true);
    expect(brandCards.some((image) => image.src === "/brand/publishrank_logo_landscape.jpg")).toBe(
      true,
    );
  });
});
