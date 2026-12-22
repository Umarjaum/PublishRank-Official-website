import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  nextVisitorPaletteIndex,
  VisitorPaletteContext,
  VISITOR_PALETTE_IDS,
  VISITOR_PALETTE_INTERVAL_MS,
  VISITOR_PALETTE_THEME_COLORS,
} from "@/components/visitor-palette-context";

function randomPaletteIndex(): number {
  const values = new Uint32Array(1);
  if (typeof window !== "undefined" && window.crypto?.getRandomValues) {
    window.crypto.getRandomValues(values);
    return values[0]! % VISITOR_PALETTE_IDS.length;
  }
  return Math.floor(Math.random() * VISITOR_PALETTE_IDS.length);
}

export function VisitorPaletteProvider({ children }: { children: ReactNode }) {
  const [cycling, setCycling] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(true);
  const paletteIndex = useRef<number | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (paletteIndex.current === null) paletteIndex.current = randomPaletteIndex();

    const applyPalette = () => {
      const id = VISITOR_PALETTE_IDS[paletteIndex.current ?? 0];
      if (id) {
        root.dataset.visitorPalette = id;
        const themeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
        if (themeColor) themeColor.content = VISITOR_PALETTE_THEME_COLORS[id];
      }
    };
    applyPalette();

    if (!cycling || reducedMotion) return;
    const timer = window.setInterval(() => {
      paletteIndex.current = nextVisitorPaletteIndex(paletteIndex.current ?? 0);
      applyPalette();
    }, VISITOR_PALETTE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [cycling, reducedMotion]);

  return (
    <VisitorPaletteContext.Provider
      value={{
        cycling: cycling && !reducedMotion,
        reducedMotion,
        toggleCycling: () => setCycling((value) => !value),
      }}
    >
      {children}
    </VisitorPaletteContext.Provider>
  );
}
