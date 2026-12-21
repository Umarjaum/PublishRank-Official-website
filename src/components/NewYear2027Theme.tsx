import { useEffect, useState } from "react";
import {
  isNewYear2027Active,
  isNewYear2027Preview,
  nextNewYear2027Transition,
} from "@/lib/new-year-2027";

export function NewYear2027Theme({
  message = "A new year for stronger publishing.",
}: {
  message?: string;
}) {
  const [active, setActive] = useState(false);
  const [preview, setPreview] = useState(false);

  useEffect(() => {
    let timer: number | undefined;

    const syncTheme = () => {
      const now = Date.now();
      const isPreview = isNewYear2027Preview(window.location.search);
      const isActive = isPreview || isNewYear2027Active(now);
      const root = document.documentElement;

      if (isActive) {
        root.dataset.seasonalTheme = "new-year-2027";
      } else if (root.dataset.seasonalTheme === "new-year-2027") {
        delete root.dataset.seasonalTheme;
      }
      setActive(isActive);
      setPreview(isPreview);

      const nextTransition = isPreview ? null : nextNewYear2027Transition(now);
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
    <aside
      className="new-year-2027-banner"
      aria-label={preview ? "New Year 2027 theme preview" : "New Year 2027 celebration"}
    >
      <div className="new-year-2027-banner__inner">
        <div className="new-year-2027-banner__copy">
          <span className="new-year-2027-banner__tag">
            {preview ? "Preview · New Year celebration" : "New Year celebration"}
          </span>
          <h2 className="new-year-2027-banner__heading">
            Happy New Year <span>2027</span>
          </h2>
          <span className="new-year-2027-banner__message">{message}</span>
        </div>
        <span className="new-year-2027-banner__year" aria-hidden="true">
          2027
        </span>
      </div>
    </aside>
  );
}
