
// Advanced celebration window: opens Dec 27 (ahead of Jan 1) so visitors see
// the New Year theme in the run-up, and runs through Jan 15.
export const NEW_YEAR_2027_START = Date.parse("2026-12-27T00:00:00+05:00");
export const NEW_YEAR_2027_END = Date.parse("2027-01-15T00:00:00+05:00");
export const NEW_YEAR_2027_START_ISO = "2026-12-27T00:00:00+05:00";
export const NEW_YEAR_2027_CELEBRATION_START_ISO = "2027-01-01T00:00:00+05:00";
export const NEW_YEAR_2027_END_ISO = "2027-01-15T00:00:00+05:00";

export const NEW_YEAR_2027_CELEBRATION_START = Date.parse(NEW_YEAR_2027_CELEBRATION_START_ISO);

export type NewYear2027CountdownPhase = "countdown" | "celebration" | "ended";

export type NewYear2027Countdown = {
  phase: NewYear2027CountdownPhase;
  /** Instant the visible countdown is ticking toward. */
  target: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalMs: number;
};

/**
 * Before midnight on January 1 the countdown targets New Year's Day;
 * from January 1 it targets the end of the celebration window (January 15).
 */
export function getNewYear2027Countdown(now: number): NewYear2027Countdown {
  const phase: NewYear2027CountdownPhase =
    now < NEW_YEAR_2027_CELEBRATION_START
      ? "countdown"
      : now < NEW_YEAR_2027_END
        ? "celebration"
        : "ended";
  const target =
    phase === "countdown"
      ? NEW_YEAR_2027_CELEBRATION_START
      : phase === "celebration"
        ? NEW_YEAR_2027_END
        : now;
  const totalMs = Math.max(0, target - now);
  const totalSeconds = Math.floor(totalMs / 1000);
  return {
    phase,
    target,
    totalMs,
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

export function isNewYear2027Preview(search: string): boolean {
  return new URLSearchParams(search).get("themePreview") === "2027";
}

export function isNewYear2027Active(now: number): boolean {
  return now >= NEW_YEAR_2027_START && now < NEW_YEAR_2027_END;
}

export function nextNewYear2027Transition(now: number): number | null {
  if (now < NEW_YEAR_2027_START) return NEW_YEAR_2027_START;
  if (now < NEW_YEAR_2027_END) return NEW_YEAR_2027_END;
  return null;
}

export function scheduleNewYear2027Transition(
  now: number,
  onTransition: () => void,
): number | null {
  const nextTransition = nextNewYear2027Transition(now);
  if (nextTransition === null) return null;
  return window.setTimeout(onTransition, Math.max(0, nextTransition - Date.now()));
}

export function newYear2027CreativeWorkSchema(
  now: number,
  options: { siteUrl: string; siteName: string; description: string },
) {
  if (!isNewYear2027Active(now)) return null;

  const siteUrl = options.siteUrl.replace(/\/$/, "");
  return {
    "@type": "CreativeWork",
    "@id": `${siteUrl}/#new-year-2027`,
    name: `New Year 2027 celebration on ${options.siteName}`,
    headline: "Happy New Year 2027",
    description: options.description,
    datePublished: NEW_YEAR_2027_START_ISO,
    expires: NEW_YEAR_2027_END_ISO,
    inLanguage: "en",
    about: { "@type": "Thing", name: "New Year 2027" },
    mainEntityOfPage: { "@id": `${siteUrl}/#webpage` },
  };
}

/** Seasonal Event node, published only while the celebration window is open. */
export function newYear2027EventSchema(
  now: number,
  options: { siteUrl: string; siteName: string; description: string },
) {
  if (!isNewYear2027Active(now)) return null;

  const siteUrl = options.siteUrl.replace(/\/$/, "");
  return {
    "@type": "Event",
    "@id": `${siteUrl}/#new-year-2027-event`,
    name: `Happy New Year 2027 celebration on ${options.siteName}`,
    description: options.description,
    startDate: NEW_YEAR_2027_CELEBRATION_START_ISO,
    endDate: NEW_YEAR_2027_END_ISO,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
    location: { "@type": "VirtualLocation", url: `${siteUrl}/` },
    organizer: { "@type": "Organization", name: options.siteName, url: `${siteUrl}/` },
    about: { "@type": "Thing", name: "New Year 2027" },
  };
}
