import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  ArrowRight,
  CalendarDays,
  Check,
  Code2,
  Download,
  Gauge,
  Map,
  PartyPopper,
  Play,
  Rocket,
  ShieldCheck,
  Sparkles,
  Trophy,
  Wand2,
  X,
  type LucideIcon,
} from "lucide-react";
import {
  getNewYear2027Countdown,
  isNewYear2027Active,
  isNewYear2027Preview,
  scheduleNewYear2027Transition,
} from "@/lib/new-year-2027";
import { CURRENT_RELEASE } from "@/lib/site";

const DISMISS_KEY = "publishrank-new-year-2027-banner-dismissed-v1";
const RESOLUTIONS_KEY = "publishrank-new-year-2027-resolutions-v1";

const pad2 = (value: number) => String(value).padStart(2, "0");

/** Decorative falling snow, generated once per mount so SSR and hydration agree. */
function NewYearSnow({ count = 26, className }: { count?: number; className: string }) {
  const flakes = useRef(
    Array.from({ length: count }, (_, i) => {
      const seed = (i + 1) * 37;
      return {
        left: (seed * 53) % 100,
        delay: -((seed * 29) % 18),
        duration: 11 + ((seed * 13) % 9),
        size: 3 + ((seed * 7) % 4),
        opacity: 0.35 + ((seed * 11) % 50) / 100,
      };
    }),
  ).current;
  return (
    <span className={className} aria-hidden="true">
      {flakes.map((flake, i) => (
        <span
          key={i}
          className="new-year-snow__flake"
          style={
            {
              left: `${flake.left}%`,
              width: `${flake.size}px`,
              height: `${flake.size}px`,
              opacity: flake.opacity,
              animationDelay: `${flake.delay}s`,
              animationDuration: `${flake.duration}s`,
            } as CSSProperties
          }
        />
      ))}
    </span>
  );
}

function useNewYearCountdown() {
  const [countdown, setCountdown] = useState(() => getNewYear2027Countdown(Date.now()));
  useEffect(() => {
    const tick = () => setCountdown(getNewYear2027Countdown(Date.now()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);
  return countdown;
}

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
        <NewYearSnow className="new-year-snow new-year-snow--banner" count={22} />
      </div>
    </aside>
  );
}

const celebrationHighlights: { Icon: LucideIcon; title: string; text: string }[] = [
  {
    Icon: Wand2,
    title: "Finish setup in 12 steps",
    text: "Start 2027 with the publisher profile, sitemaps, schema and local details done — the Setup Wizard walks you through each one and lets you save and return.",
  },
  {
    Icon: Sparkles,
    title: "Coach every article",
    text: "Smart Coach checks your headline and whether the article delivers what searchers want for your focus keyword, most important fixes first.",
  },
  {
    Icon: Code2,
    title: "Template your schema",
    text: "75 ready-made Schema Studio templates across 19 categories, previewed on a real page before anything is published.",
  },
  {
    Icon: Map,
    title: "Show up locally",
    text: "134 Local SEO business profiles across 14 niches, with services, hours and service areas shaped around your kind of business.",
  },
  {
    Icon: CalendarDays,
    title: "The year updates itself",
    text: "Copyright notices and year tokens roll into the new year automatically — historical publication dates are never touched.",
  },
  {
    Icon: ShieldCheck,
    title: "Switch safely",
    text: "Dry-run the migration, preview every field, keep a rollback ready — then make the move with PublishRank free and open source.",
  },
];

const resolutions: { Icon: LucideIcon; title: string; text: string }[] = [
  {
    Icon: Rocket,
    title: "Launch the year with a finished setup",
    text: "Run the 12-step Setup Wizard and tick off publisher details, sitemaps, schema and local SEO.",
  },
  {
    Icon: Sparkles,
    title: "Give every article a coach",
    text: "Open Smart Coach on your next post and fix the most important suggestion first.",
  },
  {
    Icon: Code2,
    title: "Add one rich result",
    text: "Pick a Schema Studio template — FAQ, HowTo, LocalBusiness — preview it, and publish.",
  },
  {
    Icon: Map,
    title: "Claim your local presence",
    text: "Create your business profile so services, hours and areas read correctly in search.",
  },
  {
    Icon: Gauge,
    title: "Check the site health once",
    text: "Review diagnostics, redirects and 404 monitoring so nothing quietly decays in 2027.",
  },
];

export function NewYear2027HomeBanner() {
  const [active, setActive] = useState(() => isNewYear2027Active(Date.now()));
  const [checked, setChecked] = useState<boolean[]>(() => resolutions.map(() => false));
  const [burstKey, setBurstKey] = useState(0);
  const countdown = useNewYearCountdown();

  useEffect(() => {
    const sync = () =>
      setActive(isNewYear2027Preview(window.location.search) || isNewYear2027Active(Date.now()));
    sync();
    try {
      const saved = window.localStorage.getItem(RESOLUTIONS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as unknown;
        if (Array.isArray(parsed)) {
          setChecked(resolutions.map((_, i) => parsed[i] === true));
        }
      }
    } catch {
      // Resolutions simply start unticked when storage is unavailable.
    }
  }, []);

  if (!active) return null;

  const doneCount = checked.filter(Boolean).length;
  const allDone = doneCount === resolutions.length;

  const toggleResolution = (index: number) => {
    setChecked((prev) => {
      const next = prev.map((value, i) => (i === index ? !value : value));
      try {
        window.localStorage.setItem(RESOLUTIONS_KEY, JSON.stringify(next));
      } catch {
        // Keep the ticks for this visit only.
      }
      if (next.every(Boolean)) setBurstKey((key) => key + 1);
      return next;
    });
  };

  const celebrate = () => setBurstKey((key) => key + 1);

  const countdownUnits = [
    { value: countdown.days, label: "Days" },
    { value: countdown.hours, label: "Hours" },
    { value: countdown.minutes, label: "Minutes" },
    { value: countdown.seconds, label: "Seconds" },
  ];

  return (
    <section className="new-year-2027-home-banner" aria-labelledby="new-year-home-title">
      <NewYearSnow className="new-year-snow new-year-snow--hero" count={30} />
      {burstKey > 0 && (
        <span key={burstKey} className="new-year-burst" aria-hidden="true">
          {Array.from({ length: 24 }, (_, i) => (
            <span key={i} className="new-year-burst__piece" style={{ "--burst-i": i } as CSSProperties} />
          ))}
        </span>
      )}
      <div className="new-year-2027-home-banner__grid">
        <div className="new-year-2027-home-banner__copy">
          <p className="new-year-2027-home-banner__eyebrow">
            <PartyPopper aria-hidden="true" /> Happy New Year 2027 · The celebration has begun
          </p>
          <h2 id="new-year-home-title">
            Happy New Year 2027 — let&apos;s make this the year your site gets found.
          </h2>
          <p>
            Start 2027 with PublishRank {CURRENT_RELEASE}: Smart Coach in the editor, Schema Studio
            templates, a 12-step Setup Wizard and automatic year updates — free and open source for
            metadata, structured data, sitemaps, Local SEO and publishing teams everywhere.
          </p>
          <div className="new-year-2027-home-banner__actions">
            <a className="new-year-2027-home-banner__cta" href="/download">
              <Download aria-hidden="true" /> Get the free plugin
            </a>
            <a className="new-year-2027-home-banner__cta new-year-2027-home-banner__cta--ghost" href="/video">
              <Play aria-hidden="true" /> Watch what&apos;s new in {CURRENT_RELEASE}
            </a>
            <button type="button" className="new-year-2027-home-banner__cta new-year-2027-home-banner__cta--ghost" onClick={celebrate}>
              <Sparkles aria-hidden="true" /> Celebrate
            </button>
          </div>
        </div>

        <div className="new-year-countdown" aria-label="Countdown to New Year 2027">
          <p className="new-year-countdown__label">
            {countdown.phase === "countdown" ? "Counting down to 2027" : "Celebration ends in"}
          </p>
          <div className="new-year-countdown__units">
            {countdownUnits.map((unit) => (
              <div key={unit.label} className="new-year-countdown__unit">
                <span className="new-year-countdown__value">{pad2(unit.value)}</span>
                <span className="new-year-countdown__unit-label">{unit.label}</span>
              </div>
            ))}
          </div>
          <p className="new-year-countdown__note" aria-live="polite">
            {countdown.phase === "countdown"
              ? "Midnight is coming — the golden theme is already live."
              : "Happy New Year! The celebration runs until January 15."}
          </p>
        </div>
      </div>

      <div className="new-year-2027-home-banner__highlights">
        {celebrationHighlights.map(({ Icon, title, text }) => (
          <article key={title} className="new-year-highlight">
            <span className="new-year-highlight__icon">
              <Icon aria-hidden="true" />
            </span>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>

      <div className="new-year-resolutions">
        <div className="new-year-resolutions__intro">
          <p className="new-year-resolutions__eyebrow">
            <Trophy aria-hidden="true" /> Your 2027 SEO resolutions
          </p>
          <h3>Five small wins to start the year strong</h3>
          <p>
            Tick each one off as you do it — your progress is saved on this device, so you can come
            back and finish the list.
          </p>
          <p className="new-year-resolutions__progress" aria-live="polite">
            {allDone
              ? "All five done — 2027 is officially underway. Happy New Year!"
              : `${doneCount} of ${resolutions.length} resolutions complete`}
          </p>
          <div className="new-year-resolutions__bar" aria-hidden="true">
            <span style={{ width: `${(doneCount / resolutions.length) * 100}%` }} />
          </div>
        </div>
        <ul className="new-year-resolutions__list">
          {resolutions.map(({ Icon, title, text }, index) => {
            const done = checked[index] ?? false;
            return (
              <li key={title}>
                <button
                  type="button"
                  className={`new-year-resolution${done ? " is-done" : ""}`}
                  aria-pressed={done}
                  onClick={() => toggleResolution(index)}
                >
                  <span className="new-year-resolution__check" aria-hidden="true">
                    {done && <Check />}
                  </span>
                  <span className="new-year-resolution__icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <span className="new-year-resolution__text">
                    <strong>{title}</strong>
                    <small>{text}</small>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <p className="new-year-2027-home-banner__foot">
        New to PublishRank? <a href="/features">Explore the features</a> or{" "}
        <a href="/changelog">see what&apos;s new in {CURRENT_RELEASE}</a>
        <ArrowRight aria-hidden="true" />
      </p>
      <span className="new-year-2027-home-banner__confetti" aria-hidden="true">
        ✨ 🎉 🥳
      </span>
    </section>
  );
}
