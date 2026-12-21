import { describe, expect, it } from "vitest";
import {
  NEW_YEAR_2027_END,
  NEW_YEAR_2027_START,
  isNewYear2027Active,
  isNewYear2027Preview,
  nextNewYear2027Transition,
} from "@/lib/new-year-2027";

describe("New Year 2027 theme window", () => {
  it("enables preview only for the explicit preview parameter", () => {
    expect(isNewYear2027Preview("?themePreview=2027")).toBe(true);
    expect(isNewYear2027Preview("?themePreview=2026")).toBe(false);
    expect(isNewYear2027Preview("")).toBe(false);
  });

  it("starts exactly at midnight on January 1 in UTC+05:00", () => {
    expect(NEW_YEAR_2027_START).toBe(Date.parse("2026-12-31T19:00:00Z"));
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
});
