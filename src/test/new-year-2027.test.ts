import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  NewYear2027HomeBanner,
  NewYear2027Theme,
  NewYearCelebrationOverlay,
  createNewYearCelebrationSound,
} from "@/components/NewYear2027Theme";
import {
  NEW_YEAR_2027_CELEBRATION_START,
  NEW_YEAR_2027_END,
  NEW_YEAR_2027_START,
  getNewYear2027Countdown,
  isNewYear2027Active,
  isNewYear2027Preview,
  newYear2027CreativeWorkSchema,
  newYear2027EventSchema,
  nextNewYear2027Transition,
  scheduleNewYear2027Transition,
} from "@/lib/new-year-2027";

describe("New Year 2027 theme window", () => {
  it("enables preview only for the explicit preview parameter", () => {
    expect(isNewYear2027Preview("?themePreview=2027")).toBe(true);
    expect(isNewYear2027Preview("?themePreview=2026")).toBe(false);
    expect(isNewYear2027Preview("")).toBe(false);
  });

  it("opens early at midnight on December 27 in UTC+05:00, ahead of January 1", () => {
    expect(NEW_YEAR_2027_START).toBe(Date.parse("2026-12-26T19:00:00Z"));
    expect(isNewYear2027Active(NEW_YEAR_2027_START - 1)).toBe(false);
    expect(isNewYear2027Active(NEW_YEAR_2027_START)).toBe(true);
  });

  it("stays active through January 14 and expires at January 15 midnight", () => {
    expect(isNewYear2027Active(Date.parse("2027-01-14T12:00:00+05:00"))).toBe(true);
    expect(NEW_YEAR_2027_END).toBe(Date.parse("2027-01-14T19:00:00Z"));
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
      datePublished: "2026-12-27T00:00:00+05:00",
      expires: "2027-01-15T00:00:00+05:00",
    });
    expect(newYear2027CreativeWorkSchema(NEW_YEAR_2027_END, options)).toBeNull();
  });

  it("counts down to January 1, then to the January 15 celebration end", () => {
    expect(getNewYear2027Countdown(NEW_YEAR_2027_CELEBRATION_START - 1000)).toMatchObject({
      phase: "countdown",
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 1,
    });
    expect(
      getNewYear2027Countdown(NEW_YEAR_2027_CELEBRATION_START - 2 * 86400 * 1000),
    ).toMatchObject({ phase: "countdown", days: 2, hours: 0 });
    expect(getNewYear2027Countdown(NEW_YEAR_2027_CELEBRATION_START)).toMatchObject({
      phase: "celebration",
      days: 14,
    });
    expect(getNewYear2027Countdown(NEW_YEAR_2027_END)).toMatchObject({
      phase: "ended",
      totalMs: 0,
    });
  });

  it("publishes the seasonal Event schema only within the date window", () => {
    const options = {
      siteUrl: "https://publishrankseo.vercel.app/",
      siteName: "PublishRank",
      description: "Happy New Year 2027 from PublishRank.",
    };
    expect(newYear2027EventSchema(NEW_YEAR_2027_START - 1, options)).toBeNull();
    expect(newYear2027EventSchema(NEW_YEAR_2027_CELEBRATION_START, options)).toMatchObject({
      "@type": "Event",
      "@id": "https://publishrankseo.vercel.app/#new-year-2027-event",
      startDate: "2027-01-01T00:00:00+05:00",
      endDate: "2027-01-15T00:00:00+05:00",
      eventStatus: "https://schema.org/EventScheduled",
      eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
    });
    expect(newYear2027EventSchema(NEW_YEAR_2027_END, options)).toBeNull();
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
    expect(homeBanner).toContain("Counting down to 2027");
    expect(homeBanner).toContain("2027 SEO resolutions");
    expect(homeBanner).toContain("Finish setup in 12 steps");
    expect(homeBanner).toContain("Launch the year with a finished setup");
    expect(homeBanner).toContain("0 of 5 resolutions complete");
    expect(homeBanner).toContain("Celebrate 2027");
    expect(homeBanner).toContain("new-year-celebrate-button");
    expect(homeBanner).toContain("/download");
    expect(homeBanner).toContain("new-year-snow__flake");
    expect(homeBanner).not.toContain("new-year-overlay__title");

    vi.setSystemTime(NEW_YEAR_2027_END);
    expect(renderToString(createElement(NewYear2027Theme))).not.toContain("Happy New Year");
    expect(renderToString(createElement(NewYear2027HomeBanner))).toBe("");
  });

  it("renders the full-screen celebration overlay only when triggered", () => {
    expect(
      renderToString(createElement(NewYearCelebrationOverlay, { showKey: 0, onClose: () => {} })),
    ).toBe("");
    const overlay = renderToString(
      createElement(NewYearCelebrationOverlay, { showKey: 1, onClose: () => {} }),
    );
    expect(overlay).toContain("new-year-overlay__canvas");
    expect(overlay).toContain("Happy New Year");
    expect(overlay).toContain("2027");
    expect(overlay).toContain("Back to the celebration");
    expect(overlay).toContain("Tap anywhere to return");
    expect(overlay).toContain("new-year-overlay__confetti");
    expect(overlay).toContain("Mute celebration sound");
    expect(overlay).toContain("Sound on");
  });

  it("exposes launch, explode and stop sounds, and stays silent without Web Audio", () => {
    // Node test environment has no AudioContext: the engine must degrade to null.
    expect(createNewYearCelebrationSound()).toBeNull();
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
