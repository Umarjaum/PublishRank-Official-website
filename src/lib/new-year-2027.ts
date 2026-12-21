export const NEW_YEAR_2027_START = Date.parse("2027-01-01T00:00:00+05:00");
export const NEW_YEAR_2027_END = Date.parse("2027-01-08T00:00:00+05:00");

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
