import { useEffect, useState } from "react";
import { ArrowRight, PartyPopper, Sparkles, X } from "lucide-react";
import {
  isNewYear2027Active,
  isNewYear2027Preview,
  scheduleNewYear2027Transition,
} from "@/lib/new-year-2027";
import { CURRENT_RELEASE } from "@/lib/site";

const DISMISS_KEY = "publishrank-new-year-2027-banner-dismissed-v1";

export function NewYear2027Theme({
  message = "Wishing the WordPress community a bright year of better publishing.",
}: {
  message?: string;
}) {
  const [active, setActive] = useState(() => isNewYear2027Active(Date.now()));
  const [preview, setPreview] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    let timer: number | undefined;

    const syncTheme = () => {
      const now = Date.now();
      const isPreview = isNewYear2027Preview(window.location.search);
      const isActive = isPreview || isNewYear2027Active(now);
      const root = document.documentElement;
      let wasDismissed = false;

      if (isActive) {
        root.dataset.seasonalTheme = "new-year-2027";
        if (!isPreview) {
          try {
            wasDismissed = window.sessionStorage.getItem(DISMISS_KEY) === "1";
          } catch {
            wasDismissed = false;
          }
        }
        if (wasDismissed) {
          root.dataset.newYearBannerDismissed = "true";
        } else {
          delete root.dataset.newYearBannerDismissed;
        }
      } else {
        if (root.dataset.seasonalTheme === "new-year-2027") {
          delete root.dataset.seasonalTheme;
        }
        delete root.dataset.newYearBannerDismissed;
      }

      setActive(isActive);
      setPreview(isPreview);
      setDismissed(wasDismissed);
      timer = isPreview ? undefined : (scheduleNewYear2027Transition(now, syncTheme) ?? undefined);
    };

    syncTheme();
    return () => {
      if (timer !== undefined) window.clearTimeout(timer);
      if (document.documentElement.dataset.seasonalTheme === "new-year-2027") {
        delete document.documentElement.dataset.seasonalTheme;
      }
      delete document.documentElement.dataset.newYearBannerDismissed;
    };
  }, []);

  if (!active || dismissed) return null;

  const dismissBanner = () => {
    if (!preview) {
      try {
        window.sessionStorage.setItem(DISMISS_KEY, "1");
      } catch {
        // Dismissal remains available for this render when storage is blocked.
      }
      document.documentElement.dataset.newYearBannerDismissed = "true";
    }
    setDismissed(true);
  };

  return (
    <aside
      className="new-year-2027-banner"
      aria-label={preview ? "New Year 2027 theme preview" : "New Year 2027 celebration"}
    >
      <div className="new-year-2027-banner__inner">
        <div className="new-year-2027-banner__copy">
          <span className="new-year-2027-banner__tag">
            <PartyPopper aria-hidden="true" />
            {preview ? "Preview · New Year celebration" : "New Year celebration"}
            <span aria-hidden="true"> · 🎉 🥳</span>
          </span>
          <h2 className="new-year-2027-banner__heading">
            Happy New Year <span>2027</span>
          </h2>
          <p className="new-year-2027-banner__message">{message}</p>
        </div>
        <div className="new-year-2027-banner__actions">
          <a
            className="new-year-2027-banner__link"
            href="/changelog"
            aria-label={`Explore the latest PublishRank release, version ${CURRENT_RELEASE}`}
          >
            <Sparkles aria-hidden="true" />
            <span>Explore</span>
            <ArrowRight aria-hidden="true" />
          </a>
          <button
            type="button"
            className="new-year-2027-banner__dismiss"
            onClick={dismissBanner}
            aria-label="Dismiss New Year 2027 banner"
            title="Dismiss celebration banner"
          >
            <X aria-hidden="true" />
          </button>
        </div>
        <span className="new-year-2027-banner__year" aria-hidden="true">
          2027
        </span>
      </div>
    </aside>
  );
}

export function NewYear2027HomeBanner() {
  const [active, setActive] = useState(() => isNewYear2027Active(Date.now()));

  useEffect(() => {
    const sync = () =>
      setActive(isNewYear2027Preview(window.location.search) || isNewYear2027Active(Date.now()));
    sync();
  }, []);

  if (!active) return null;

  return (
    <section className="new-year-2027-home-banner" aria-labelledby="new-year-home-title">
      <div className="new-year-2027-home-banner__copy">
        <p className="new-year-2027-home-banner__eyebrow">
          <Sparkles aria-hidden="true" /> The countdown to 2027 has started · Happy New Year 2027
        </p>
        <h2 id="new-year-home-title">Happy New Year 2027 is almost here — start the year with a clearer SEO workflow.</h2>
        <p>
          Get ready for 2027 with PublishRank {CURRENT_RELEASE}: the editor Smart Coach, Schema Studio
          templates, a 12-step Setup Wizard and automatic year updates — free and open source for
          metadata, structured data, sitemaps, Local SEO and publishing teams.
        </p>
      </div>
      <a className="new-year-2027-home-banner__cta" href="/video">
        Watch what&apos;s new in {CURRENT_RELEASE} <ArrowRight aria-hidden="true" />
      </a>
      <span className="new-year-2027-home-banner__confetti" aria-hidden="true">
        ✨ 🎉 🥳
      </span>
    </section>
  );
}
