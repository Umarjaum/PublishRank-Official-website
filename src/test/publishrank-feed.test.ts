import { describe, expect, it } from "vitest";
import { buildFeed, feedSchema } from "@/lib/publishrank-feed";
import { releases } from "@/lib/releases";

const compare = (a: string, b: string) => {
  const pa = a.split(".").map(Number);
  const pb = b.split(".").map(Number);
  for (let i = 0; i < 3; i++) {
    const diff = (pa[i] ?? 0) - (pb[i] ?? 0);
    if (diff !== 0) return diff;
  }
  return 0;
};

describe("PublishRank JSON feed", () => {
  it("publishes 2.27.1 as latest and retains the 2.27.0 history", () => {
    const feed = buildFeed();
    expect(feed.latest_version).toBe("2.27.1");
    expect(feed.releases[0]?.version).toBe("2.27.1");
    expect(feed.releases[0]?.date).toBe("2026-12-08");
    expect(feed.releases[0]?.minimum_wp).toBe("6.3");
    expect(feed.releases[0]?.minimum_php).toBe("7.4");
    expect(feed.releases[0]?.tested_up_to).toBe("7.1");
    expect(feed.releases[1]?.version).toBe("2.27.0");
    expect(feed.releases[1]?.date).toBe("2026-12-07");
    expect(feed.announcements[0]?.summary).toContain("core updates");
    expect(feed.announcements[0]?.summary).toContain("WordPress 6.3+");
    expect(feed.announcements[0]?.summary).toContain("not broad compatibility testing");
    expect(feed.links.find((link) => link.id === "release-report")?.url).toBe(
      "https://publishrankseo.vercel.app/reports/publishrank-2.27.1-release-report.md",
    );
    expect(feed.links.find((link) => link.id === "video")?.url).toBe(
      "https://publishrankseo.vercel.app/video",
    );
  });

  it("lists releases newest first", () => {
    for (let i = 1; i < releases.length; i++) {
      expect(compare(releases[i - 1]?.version ?? "", releases[i]?.version ?? "")).toBeGreaterThan(
        0,
      );
    }
  });

  it("only links to https pages on the official website", () => {
    const feed = buildFeed();
    const urls = [
      feed.website,
      ...feed.releases.map((r) => r.url),
      ...feed.news.map((n) => n.url),
      ...feed.announcements.map((a) => a.url),
      ...feed.links.map((l) => l.url),
    ];
    for (const url of urls) expect(url.startsWith("https://publishrankseo.vercel.app/")).toBe(true);
  });

  it("links the release announcement to the 2.27.1 release notes", () => {
    const feed = buildFeed();
    expect(feed.announcements[0]?.url).toBe("https://publishrankseo.vercel.app/changelog#v2-27-1");
  });

  it("rejects a link to another website", () => {
    const feed = buildFeed();
    const bad = { ...feed, links: [{ id: "x", title: "X", url: "https://example.com/" }] };
    expect(feedSchema.safeParse(bad).success).toBe(false);
  });

  it("rejects a plain http link on the official host", () => {
    const feed = buildFeed();
    const bad = {
      ...feed,
      links: [{ id: "x", title: "X", url: "http://publishrankseo.vercel.app/" }],
    };
    expect(feedSchema.safeParse(bad).success).toBe(false);
  });

  it("rejects HTML in text fields", () => {
    const feed = buildFeed();
    const bad = {
      ...feed,
      releases: feed.releases.map((r) => ({ ...r, title: "<script>x</script>" })),
    };
    expect(feedSchema.safeParse(bad).success).toBe(false);
  });

  it("rejects unknown fields", () => {
    const feed = buildFeed();
    expect(feedSchema.safeParse({ ...feed, run: "code" }).success).toBe(false);
  });
});
