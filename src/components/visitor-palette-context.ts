import { createContext, useContext } from "react";

export const VISITOR_PALETTE_INTERVAL_MS = 8_000;
export const VISITOR_PALETTE_IDS = ["ocean", "forest", "orchid", "citrus", "coral"] as const;
export type VisitorPaletteId = (typeof VISITOR_PALETTE_IDS)[number];
export const VISITOR_PALETTE_THEME_COLORS: Record<VisitorPaletteId, string> = {
  ocean: "#3658c7",
  forest: "#16764f",
  orchid: "#86459b",
  citrus: "#73871c",
  coral: "#b14635",
};

export const VisitorPaletteContext = createContext<{
  cycling: boolean;
  reducedMotion: boolean;
  toggleCycling: () => void;
} | null>(null);

export function nextVisitorPaletteIndex(
  current: number,
  total = VISITOR_PALETTE_IDS.length,
): number {
  if (total < 1) return 0;
  return ((current % total) + 1) % total;
}

export function useVisitorPalette() {
  const context = useContext(VisitorPaletteContext);
  if (!context) throw new Error("useVisitorPalette must be used inside VisitorPaletteProvider");
  return context;
}
