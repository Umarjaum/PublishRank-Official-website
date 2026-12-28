// Preview/celebration window opens early (Dec 28) so visitors see the New Year
// theme in the days before Jan 1; the CreativeWork schema still dates the
// celebration itself from Jan 1 (see NEW_YEAR_2027_CELEBRATION_START_ISO).
export const NEW_YEAR_2027_START = Date.parse("2026-12-28T00:00:00+05:00");
export const NEW_YEAR_2027_END = Date.parse("2027-01-08T00:00:00+05:00");
export const NEW_YEAR_2027_START_ISO = "2026-12-28T00:00:00+05:00";
export const NEW_YEAR_2027_CELEBRATION_START_ISO = "2027-01-01T00:00:00+05:00";
export const NEW_YEAR_2027_END_ISO = "2027-01-08T00:00:00+05:00";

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
