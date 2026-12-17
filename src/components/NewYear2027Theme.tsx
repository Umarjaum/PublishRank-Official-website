import { useEffect, useState } from "react";
import { isNewYear2027Active, nextNewYear2027Transition } from "@/lib/new-year-2027";

export function NewYear2027Theme({
  message = "A new year for stronger publishing.",
}: {
  message?: string;
}) {
  const [active, setActive] = useState(false);

  useEffect(() => {
    let timer: number | undefined;

    const syncTheme = () => {
      const now = Date.now();
      const isActive = isNewYear2027Active(now);
      const root = document.documentElement;

      if (isActive) {
        root.dataset.seasonalTheme = "new-year-2027";
      } else if (root.dataset.seasonalTheme === "new-year-2027") {
        delete root.dataset.seasonalTheme;
      }
      setActive(isActive);

      const nextTransition = nextNewYear2027Transition(now);
      if (nextTransition !== null) {
        timer = window.setTimeout(syncTheme, Math.max(0, nextTransition - Date.now()));
      }
    };

    syncTheme();
    return () => {
      if (timer !== undefined) window.clearTimeout(timer);
      if (document.documentElement.dataset.seasonalTheme === "new-year-2027") {
        delete document.documentElement.dataset.seasonalTheme;
      }
    };
  }, []);

  if (!active) return null;

  return (
    <aside className="new-year-2027-banner" aria-label="New Year 2027 celebration">
      <span className="new-year-2027-banner__tag">New Year 2027</span>
      <span className="new-year-2027-banner__message">{message}</span>
    </aside>
  );
}
