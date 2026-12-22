import { describe, expect, it } from "vitest";
import {
  nextVisitorPaletteIndex,
  VISITOR_PALETTE_IDS,
  VISITOR_PALETTE_INTERVAL_MS,
  VISITOR_PALETTE_THEME_COLORS,
} from "@/components/visitor-palette-context";

describe("visitor color palettes", () => {
  it("provides distinct palette choices with a matching browser theme color", () => {
    expect(new Set(VISITOR_PALETTE_IDS).size).toBe(VISITOR_PALETTE_IDS.length);
    expect(Object.keys(VISITOR_PALETTE_THEME_COLORS).sort()).toEqual(
      [...VISITOR_PALETTE_IDS].sort(),
    );
    expect(VISITOR_PALETTE_IDS).toHaveLength(5);
  });

  it("cycles forward and wraps around to the first palette", () => {
    expect(nextVisitorPaletteIndex(0)).toBe(1);
    expect(nextVisitorPaletteIndex(VISITOR_PALETTE_IDS.length - 1)).toBe(0);
    expect(nextVisitorPaletteIndex(3, 4)).toBe(0);
    expect(nextVisitorPaletteIndex(0, 0)).toBe(0);
  });

  it("rotates at a gentle, predictable interval", () => {
    expect(VISITOR_PALETTE_INTERVAL_MS).toBe(8_000);
  });
});
