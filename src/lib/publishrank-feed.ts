// Public PublishRank feed: the machine-readable copy of this website's releases, news and notices.
// Served at /publishrank-feed.json and read by the WordPress plugin's News & What's New screen.
// Everything here is derived from the same modules the website renders, so nothing is duplicated.
import { z } from "zod";
import { newsroomArticles } from "@/lib/news-content";
import { latestRelease, releaseAnchor, releases, type ChangeKind } from "@/lib/releases";
import { SITE_URL } from "@/lib/site";

export const FEED_PATH = "/publishrank-feed.json";
export const FEED_SCHEMA_VERSION = 1;

const SITE_HOST = new URL(SITE_URL).host;

/** Official announcements. Keep them short; each links to a page on this website. */
export const announcements: {
  id: string;
  title: string;
  summary: string;
  level: "info" | "important" | "security";
  published_at: string;
  path: string;
}[] = [
  {
    id: "release-3-2-0",
    title: "PublishRank SEO 3.2.0 is available",
    summary:
      "Smart Coach in the editor, 75 Schema Studio templates, a 12-step Setup Wizard, Site Navigation and Article schema name fixes, automatic year and starter translations. Existing settings are preserved.",
    level: "important",
    published_at: "2026-12-27T00:00:00Z",
    path: `/changelog#${releaseAnchor("3.2.0")}`,
  },
  {
    id: "release-3-1-1",
    title: "PublishRank SEO 3.1.1 is available",
    summary:
      "The Action Centre is directly accessible from the PublishRank menu, with clearer navigation on desktop and mobile.",
    level: "important",
    published_at: "2026-12-24T00:00:00Z",
    path: `/changelog#${releaseAnchor("3.1.1")}`,
  },
  {
    id: "release-2-28-0",
    title: "PublishRank SEO 2.28.0: minor edits and a focused editor",
    summary:
      "Adds one-save Minor edit for published typo fixes, groups less-used screens under More tools, and explains read-only SEO fields for users without Edit SEO permission.",
    level: "info",
    published_at: "2026-12-10T00:00:00Z",
    path: `/changelog#${releaseAnchor("2.28.0")}`,
  },
  {
    id: "release-2-27-1",
    title: "PublishRank SEO 2.27.1 is available",
    summary:
      "Fixes stale cached WordPress toolbar CSS and doubled icons after core updates when Hide the WordPress version is enabled. Core CSS/JS URLs retain an opaque, non-revealing token that changes per core release. Metadata declares WordPress 6.3+, PHP 7.4+ and tested up to WordPress 7.1; a targeted WordPress 7.2 reproduction is not broad compatibility testing.",
    level: "important",
    published_at: "2026-12-08T00:00:00Z",
    path: `/changelog#${releaseAnchor("2.27.1")}`,
  },
  {
    id: "release-2-27-0",
    title: "PublishRank SEO 2.27.0: privacy and sitemap reliability",
    summary:
      "Corrects News sitemap eligibility, strengthens analytics privacy and REST protections, and improves sitemap freshness and article-score feedback. The supplied report records WordPress 7.1.5, PHP 8.4 and SQLite checks; PHP 7.4, MySQL/MariaDB and the live site were not verified.",
    level: "info",
    published_at: "2026-12-07T00:00:00Z",
    path: `/changelog#${releaseAnchor("2.27.0")}`,
  },
  {
    id: "release-2-26-2",
    title: "PublishRank SEO 2.26.2: editor, media and REST API updates",
    summary:
      "Unifies Classic and block-editor workflows, protects SEO edits and REST editorial data, adds media-management and licence fields, expands previews, and introduces the REST API. The included report documents WordPress 7.1.5, PHP 8.3 and SQLite checks, with untested areas noted.",
    level: "info",
    published_at: "2026-11-24T00:00:00Z",
    path: `/changelog#${releaseAnchor("2.26.2")}`,
  },
];

const officialUrl = z
  .string()
  .max(300)
  .url()
  .refine((value) => {
    const url = new URL(value);
    return url.protocol === "https:" && url.host === SITE_HOST && !url.username && !url.password;
  }, "must be an https URL on the official PublishRank website");

const id = z.string().regex(/^[a-z0-9][a-z0-9-]{0,79}$/);
const text = (max: number) =>
  z
    .string()
    .min(1)
    .max(max)
    .refine((value) => !/[<>]/.test(value), "plain text only");
const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
const isoDateTime = z.string().regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/);
const version = z.string().regex(/^\d+\.\d+\.\d+$/);
const changeKinds: [ChangeKind, ...ChangeKind[]] = [
  "feature",
  "improvement",
  "fix",
  "security",
  "compatibility",
];

/** The published contract. The plugin applies the same limits on its side. */
export const feedSchema = z
  .object({
    schema_version: z.literal(FEED_SCHEMA_VERSION),
    product: z.literal("PublishRank"),
    updated_at: isoDateTime,
    latest_version: version,
    website: officialUrl,
    releases: z
      .array(
        z
          .object({
            version,
            date: isoDate.nullable(),
            title: text(140),
            summary: text(400),
            url: officialUrl,
            minimum_wp: z.string().regex(/^\d+\.\d+$/),
            minimum_php: z.string().regex(/^\d+\.\d+$/),
            tested_up_to: z.string().regex(/^\d+\.\d+$/),
            changes: z
              .array(z.object({ type: z.enum(changeKinds), text: text(400) }).strict())
              .max(40),
          })
          .strict(),
      )
      .min(1)
      .max(30),
    news: z
      .array(
        z
          .object({
            id,
            title: text(160),
            summary: text(400),
            category: text(40),
            published_at: isoDateTime,
            url: officialUrl,
            featured: z.boolean(),
          })
          .strict(),
      )
      .max(30),
    announcements: z
      .array(
        z
          .object({
            id,
            title: text(140),
            summary: text(400),
            level: z.enum(["info", "important", "security"]),
            published_at: isoDateTime,
            url: officialUrl,
          })
          .strict(),
      )
      .max(10),
    links: z.array(z.object({ id, title: text(60), url: officialUrl }).strict()).max(12),
  })
  .strict();

export type PublishRankFeed = z.infer<typeof feedSchema>;

const toDateTime = (date: string) => `${date}T00:00:00Z`;

export function buildFeed(): PublishRankFeed {
  const news = newsroomArticles.slice(0, 12).map((article, index) => ({
    id: article.slug,
    title: article.title,
    summary: article.dek,
    category: article.category,
    published_at: toDateTime(article.published),
    url: `${SITE_URL}/news/${article.slug}`,
    featured: index === 0,
  }));
  // Deterministic timestamp (newest dated item), so the response and its ETag only change with content.
  const stamps = [
    ...releases.flatMap((r) => (r.date ? [toDateTime(r.date)] : [])),
    ...news.map((n) => n.published_at),
    ...announcements.map((a) => a.published_at),
  ].sort();
  const feed: PublishRankFeed = {
    schema_version: FEED_SCHEMA_VERSION,
    product: "PublishRank",
    updated_at: stamps[stamps.length - 1] ?? "2026-01-01T00:00:00Z",
    latest_version: latestRelease.version,
    website: `${SITE_URL}/`,
    releases: releases.map((release) => ({
      version: release.version,
      date: release.date,
      title: release.title,
      summary: release.summary,
      url: `${SITE_URL}/changelog#${releaseAnchor(release.version)}`,
      minimum_wp: release.minimumWp,
      minimum_php: release.minimumPhp,
      tested_up_to: release.testedUpTo,
      changes: release.changes.map((change) => ({ type: change.kind, text: change.text })),
    })),
    news,
    announcements: announcements.map(({ path, ...rest }) => ({
      ...rest,
      url: `${SITE_URL}${path}`,
    })),
    links: [
      { id: "documentation", title: "Documentation", url: `${SITE_URL}/documentation` },
      {
        id: "release-report",
        title: "2.28.0 release report",
        url: `${SITE_URL}/reports/publishrank-2.28.0-release-report.md`,
      },
      { id: "video", title: "Product video", url: `${SITE_URL}/video` },
      { id: "changelog", title: "Full release history", url: `${SITE_URL}/changelog` },
      { id: "download", title: "Download", url: `${SITE_URL}/download` },
      { id: "support", title: "Support", url: `${SITE_URL}/support` },
      { id: "security", title: "Security", url: `${SITE_URL}/security` },
    ],
  };
  // Never publish a feed that breaks the contract.
  return feedSchema.parse(feed);
}
