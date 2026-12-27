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
  it("publishes 3.2.0 as latest and retains prior release history", () => {
    const feed = buildFeed();
    expect(feed.latest_version).toBe("3.2.0");
    expect(feed.releases[0]?.version).toBe("3.2.0");
    expect(feed.releases[0]?.date).toBe("2026-12-27");
    expect(feed.releases[0]?.minimum_wp).toBe("6.3");
    expect(feed.releases[0]?.minimum_php).toBe("7.4");
    expect(feed.releases[0]?.tested_up_to).toBe("7.1");
    expect(feed.releases[1]?.version).toBe("3.1.1");
    expect(feed.releases[2]?.version).toBe("3.1.0");
    expect(feed.releases[2]?.date).toBeNull();
    expect(feed.releases[2]?.changes.map((change) => change.text).join(" ")).toContain(
      "Click Rescue",
    );
    expect(feed.releases[3]?.version).toBe("2.28.0");
    expect(feed.releases[4]?.version).toBe("2.27.1");
    expect(feed.news[0]?.id).toBe("publishrank-3-2-smart-coach-schema-studio");
    expect(feed.news[0]?.category).toBe("Product updates");
    expect(feed.news[0]?.summary).toContain("Smart Coach");
    expect(feed.news[0]?.featured).toBe(true);
    const briefing = feed.news.find((n) => n.id === "google-december-2026-core-update-policy-briefing");
    expect(briefing?.category).toBe("Search briefing");
    expect(briefing?.summary).toContain("23-day, 19-hour");
    expect(feed.news).toHaveLength(11);
    expect(feed.announcements).toHaveLength(6);
    expect(feed.announcements.map((announcement) => announcement.id)).toEqual([
      "release-3-2-0",
      "release-3-1-1",
      "release-2-28-0",
      "release-2-27-1",
      "release-2-27-0",
      "release-2-26-2",
    ]);
    expect(feed.announcements[0]?.summary).toContain("Smart Coach");
    expect(feed.announcements[0]?.url).toContain("/changelog#v3-2-0");
    expect(feed.announcements[0]?.title).toContain("3.2.0");
    expect(feed.links.find((link) => link.id === "release-report")?.url).toBe(
      "https://publishrankseo.vercel.app/reports/publishrank-2.28.0-release-report.md",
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

  it("links the release announcement to the 3.2.0 release notes", () => {
    const feed = buildFeed();
    expect(feed.announcements[0]?.url).toBe("https://publishrankseo.vercel.app/changelog#v3-2-0");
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
