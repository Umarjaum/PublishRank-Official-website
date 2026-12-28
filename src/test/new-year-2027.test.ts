import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { NewYear2027HomeBanner, NewYear2027Theme } from "@/components/NewYear2027Theme";
import {
  NEW_YEAR_2027_END,
  NEW_YEAR_2027_START,
  isNewYear2027Active,
  isNewYear2027Preview,
  newYear2027CreativeWorkSchema,
  nextNewYear2027Transition,
  scheduleNewYear2027Transition,
} from "@/lib/new-year-2027";

describe("New Year 2027 theme window", () => {
  it("enables preview only for the explicit preview parameter", () => {
    expect(isNewYear2027Preview("?themePreview=2027")).toBe(true);
    expect(isNewYear2027Preview("?themePreview=2026")).toBe(false);
    expect(isNewYear2027Preview("")).toBe(false);
  });

  it("opens early at midnight on December 28 in UTC+05:00, ahead of January 1", () => {
    expect(NEW_YEAR_2027_START).toBe(Date.parse("2026-12-27T19:00:00Z"));
    expect(isNewYear2027Active(NEW_YEAR_2027_START - 1)).toBe(false);
    expect(isNewYear2027Active(NEW_YEAR_2027_START)).toBe(true);
  });

  it("stays active during January 1–7 and expires at January 8 midnight", () => {
    expect(isNewYear2027Active(NEW_YEAR_2027_START + 7 * 24 * 60 * 60 * 1000 - 1)).toBe(true);
    expect(NEW_YEAR_2027_END).toBe(Date.parse("2027-01-07T19:00:00Z"));
    expect(isNewYear2027Active(NEW_YEAR_2027_END)).toBe(false);
  });

  it("schedules only the next boundary", () => {
    expect(nextNewYear2027Transition(NEW_YEAR_2027_START - 1000)).toBe(NEW_YEAR_2027_START);
    expect(nextNewYear2027Transition(NEW_YEAR_2027_START + 1000)).toBe(NEW_YEAR_2027_END);
    expect(nextNewYear2027Transition(NEW_YEAR_2027_END)).toBeNull();
  });

  it("publishes the seasonal CreativeWork schema only within the date window", () => {
    const options = {
      siteUrl: "https://publishrankseo.vercel.app/",
      siteName: "PublishRank",
      description: "Happy New Year 2027 from PublishRank.",
    };
    expect(newYear2027CreativeWorkSchema(NEW_YEAR_2027_START - 1, options)).toBeNull();
    expect(newYear2027CreativeWorkSchema(NEW_YEAR_2027_START, options)).toMatchObject({
      "@type": "CreativeWork",
      "@id": "https://publishrankseo.vercel.app/#new-year-2027",
      headline: "Happy New Year 2027",
      datePublished: "2026-12-28T00:00:00+05:00",
      expires: "2027-01-08T00:00:00+05:00",
    });
    expect(newYear2027CreativeWorkSchema(NEW_YEAR_2027_END, options)).toBeNull();
  });
});

describe("New Year 2027 rendering and timer", () => {
  afterEach(() => vi.useRealTimers());

  it("includes banner copy in server HTML only during the active window", () => {
    vi.useFakeTimers();
    vi.setSystemTime(NEW_YEAR_2027_START);
    const globalBanner = renderToString(createElement(NewYear2027Theme));
    expect(globalBanner).toContain("Happy New Year");
    expect(globalBanner).toContain("/changelog");

    const homeBanner = renderToString(createElement(NewYear2027HomeBanner));
    expect(homeBanner).toContain("Happy New Year 2027");
    expect(homeBanner).toContain("3.2.0");
    expect(homeBanner).toContain("/video");

    vi.setSystemTime(NEW_YEAR_2027_END);
    expect(renderToString(createElement(NewYear2027Theme))).not.toContain("Happy New Year");
    expect(renderToString(createElement(NewYear2027HomeBanner))).toBe("");
  });

  it("fires the component's scheduled callback at the exact start and end instants", () => {
    vi.useFakeTimers();
    vi.setSystemTime(NEW_YEAR_2027_START - 1000);
    const onTransition = vi.fn();
    scheduleNewYear2027Transition(Date.now(), onTransition);

    vi.advanceTimersByTime(999);
    expect(onTransition).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    expect(onTransition).toHaveBeenCalledTimes(1);

    scheduleNewYear2027Transition(Date.now(), onTransition);
    vi.advanceTimersByTime(NEW_YEAR_2027_END - NEW_YEAR_2027_START - 1);
    expect(onTransition).toHaveBeenCalledTimes(1);
    vi.advanceTimersByTime(1);
    expect(onTransition).toHaveBeenCalledTimes(2);
  });
});
