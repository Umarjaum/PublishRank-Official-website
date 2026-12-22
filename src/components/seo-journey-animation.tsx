import { useEffect, useState } from "react";
import { Code2, FileText, Globe, Pause, Play, Search } from "lucide-react";

const stages = [
  {
    Icon: Globe,
    eyebrow: "01 · DISCOVER",
    title: "Find a useful URL",
    text: "Sitemaps and internal links can expose pages to search engines.",
    signal: "SITEMAP · LINKS",
  },
  {
    Icon: Search,
    eyebrow: "02 · CRAWL",
    title: "Request the page",
    text: "A search engine decides whether and when to request a page.",
    signal: "CRAWL TIMING VARIES",
  },
  {
    Icon: Code2,
    eyebrow: "03 · INTERPRET",
    title: "Read page signals",
    text: "Content, metadata and structured data provide context.",
    signal: "TITLE · CANONICAL · SCHEMA",
  },
  {
    Icon: FileText,
    eyebrow: "04 · PRESENT",
    title: "Choose what to show",
    text: "Search engines choose whether and how a result appears.",
    signal: "PRESENTATION VARIES",
  },
] as const;

export function SeoJourneyAnimation() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(true);
  const [pausedByVisitor, setPausedByVisitor] = useState(false);
  const isPaused = prefersReducedMotion || pausedByVisitor;

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(preference.matches);
    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  return (
    <figure
      className="seo-journey"
      data-animation-state={isPaused ? "paused" : "playing"}
      aria-labelledby="seo-journey-caption"
    >
      <div className="seo-journey__toolbar">
        <p className="seo-journey__eyebrow">
          <span className="seo-journey__status-dot" aria-hidden="true" />
          Illustrative SEO workflow
        </p>
        <button
          type="button"
          className="seo-journey__motion-toggle"
          onClick={() => setPausedByVisitor((current) => !current)}
          disabled={prefersReducedMotion}
          aria-pressed={pausedByVisitor}
          aria-label={
            prefersReducedMotion
              ? "Animation disabled by your reduced-motion preference"
              : pausedByVisitor
                ? "Play SEO workflow animation"
                : "Pause SEO workflow animation"
          }
          title={
            prefersReducedMotion
              ? "Animation disabled by your reduced-motion preference"
              : pausedByVisitor
                ? "Play animation"
                : "Pause animation"
          }
        >
          {prefersReducedMotion ? (
            <span>Reduced motion</span>
          ) : pausedByVisitor ? (
            <>
              <Play aria-hidden="true" className="h-3.5 w-3.5" />
              <span>Play</span>
            </>
          ) : (
            <>
              <Pause aria-hidden="true" className="h-3.5 w-3.5" />
              <span>Pause</span>
            </>
          )}
        </button>
      </div>

      <div className="seo-journey__track">
        <div className="seo-journey__rail" aria-hidden="true">
          <span className="seo-journey__packet" />
          <span className="seo-journey__packet" />
          <span className="seo-journey__packet" />
        </div>
        <ol className="seo-journey__steps">
          {stages.map(({ Icon, eyebrow, title, text, signal }) => (
            <li className="seo-journey__step" key={eyebrow}>
              <span className="seo-journey__node" aria-hidden="true">
                <Icon className="h-5 w-5" />
              </span>
              <div className="seo-journey__card">
                <p className="seo-journey__step-label">{eyebrow}</p>
                <h3>{title}</h3>
                <p className="seo-journey__description">{text}</p>
                <span className="seo-journey__signal-label">{signal}</span>
                {eyebrow.startsWith("04") && (
                  <div className="seo-journey__sample-result">
                    <span>example.com › guide</span>
                    <strong>Example page title</strong>
                    <small>Search may choose a different title or snippet.</small>
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>

      <figcaption id="seo-journey-caption" className="seo-journey__caption">
        Illustration only. Search engines control crawling, indexing, result appearance and
        rankings.
      </figcaption>
    </figure>
  );
}
