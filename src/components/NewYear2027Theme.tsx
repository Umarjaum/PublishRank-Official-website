import { useEffect, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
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
  Volume2,
  VolumeX,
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

type FireworkParticle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  color: string;
  size: number;
};

type FireworkRocket = {
  x: number;
  y: number;
  targetY: number;
  speed: number;
  color: string;
};

const FIREWORK_COLORS = ["#f2c94c", "#f2994a", "#eb5757", "#bb6bd9", "#56ccf2", "#6fcf97", "#fff3c4"];

export type NewYearCelebrationSound = {
  /** Rising whistle as a rocket launches. */
  launch: () => void;
  /** Deep boom plus sizzling crackle as a firework explodes. */
  explode: () => void;
  /** Stops every scheduled sound and closes the audio context. */
  stop: () => void;
};

/**
 * Synthesized celebration audio (Web Audio API — no audio files to license
 * or download): launch whooshes, explosion booms with crackle, and a gentle
 * “Auld Lang Syne”-style chime melody under the show. Created lazily on the
 * first user gesture so browser autoplay policies are respected, and kept
 * deliberately quiet. Returns null when Web Audio is unavailable.
 */
export function createNewYearCelebrationSound(): NewYearCelebrationSound | null {
  if (typeof window === "undefined") return null;
  const AudioContextCtor =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioContextCtor) return null;

  const ctx = new AudioContextCtor();
  const master = ctx.createGain();
  master.gain.value = 0.5;
  master.connect(ctx.destination);
  const startedAt = ctx.currentTime;
  let stopped = false;

  const noiseBuffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 2), ctx.sampleRate);
  const channelData = noiseBuffer.getChannelData(0);
  for (let i = 0; i < channelData.length; i++) channelData[i] = Math.random() * 2 - 1;

  const noiseSource = (when: number, duration: number) => {
    const source = ctx.createBufferSource();
    source.buffer = noiseBuffer;
    source.loop = true;
    source.start(when, Math.random());
    source.stop(when + duration + 0.05);
    return source;
  };

  const launch = () => {
    if (stopped) return;
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(320, t);
    osc.frequency.exponentialRampToValueAtTime(1480, t + 0.55);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.05, t + 0.12);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.6);
    osc.connect(gain).connect(master);
    osc.start(t);
    osc.stop(t + 0.65);
    // Soft filtered-noise whoosh under the whistle.
    const noise = noiseSource(t, 0.45);
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(500, t);
    filter.frequency.exponentialRampToValueAtTime(2400, t + 0.4);
    filter.Q.value = 1.2;
    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.035, t);
    noiseGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);
    noise.connect(filter).connect(noiseGain).connect(master);
  };

  const explode = () => {
    if (stopped) return;
    const t = ctx.currentTime;
    // Deep boom: pitch-dropping sine thump.
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(150, t);
    osc.frequency.exponentialRampToValueAtTime(38, t + 0.5);
    oscGain.gain.setValueAtTime(0.22, t);
    oscGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.65);
    osc.connect(oscGain).connect(master);
    osc.start(t);
    osc.stop(t + 0.7);
    // Burst body: low-passed noise wash.
    const body = noiseSource(t, 0.55);
    const bodyFilter = ctx.createBiquadFilter();
    bodyFilter.type = "lowpass";
    bodyFilter.frequency.setValueAtTime(3200, t);
    bodyFilter.frequency.exponentialRampToValueAtTime(240, t + 0.5);
    const bodyGain = ctx.createGain();
    bodyGain.gain.setValueAtTime(0.16, t);
    bodyGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.55);
    body.connect(bodyFilter).connect(bodyGain).connect(master);
    // Crackle tail: short high-passed pops sprinkled after the boom.
    for (let i = 0; i < 9; i++) {
      const popAt = t + 0.08 + Math.random() * 0.7;
      const pop = noiseSource(popAt, 0.05);
      const popFilter = ctx.createBiquadFilter();
      popFilter.type = "highpass";
      popFilter.frequency.value = 3200;
      const popGain = ctx.createGain();
      popGain.gain.setValueAtTime(0.05 + Math.random() * 0.05, popAt);
      popGain.gain.exponentialRampToValueAtTime(0.0001, popAt + 0.05);
      pop.connect(popFilter).connect(popGain).connect(master);
    }
  };

  // Festive chime melody (public-domain tune) scheduled once under the show.
  const melody: [number, number][] = [
    [392, 0.5], [523.25, 1], [523.25, 0.5], [587.33, 1], [659.25, 1], [783.99, 1.5],
    [659.25, 0.5], [783.99, 1], [880, 1], [1046.5, 1.5], [880, 0.5], [783.99, 1],
    [659.25, 1], [587.33, 1], [523.25, 2],
  ];
  const beat = 0.42;
  let cursor = startedAt + 0.35;
  for (const [frequency, beats] of melody) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.value = frequency;
    const peak = 0.07;
    gain.gain.setValueAtTime(0.0001, cursor);
    gain.gain.exponentialRampToValueAtTime(peak, cursor + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, cursor + beats * beat * 0.95);
    osc.connect(gain).connect(master);
    osc.start(cursor);
    osc.stop(cursor + beats * beat);
    cursor += beats * beat;
  }

  return {
    launch,
    explode,
    stop: () => {
      if (stopped) return;
      stopped = true;
      void ctx.close().catch(() => undefined);
    },
  };
}

/**
 * Full-screen celebration: canvas fireworks launch across the sky while a
 * confetti rain falls, behind a giant animated New Year greeting.
 * Click anywhere, press Escape, or wait ~7s for it to bow out.
 */
export function NewYearCelebrationOverlay({
  showKey,
  onClose,
}: {
  showKey: number;
  onClose: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const soundRef = useRef<NewYearCelebrationSound | null>(null);
  const [soundOn, setSoundOn] = useState(true);
  // Portals mount at the page root so the fixed overlay covers the whole
  // viewport (no transformed ancestor can shrink or offset it). The inline
  // fallback keeps server rendering working.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (showKey === 0) return;
    closeRef.current?.focus();
    // The overlay only ever opens from a click, so audio may start here.
    soundRef.current?.stop();
    soundRef.current = createNewYearCelebrationSound();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      soundRef.current?.stop();
      soundRef.current = null;
    };
  }, [showKey, onClose]);

  useEffect(() => {
    if (showKey === 0) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const rockets: FireworkRocket[] = [];
    const particles: FireworkParticle[] = [];
    const startedAt = performance.now();
    const showMs = reducedMotion ? 2500 : 7000;
    let raf = 0;
    let lastLaunch = 0;

    const explode = (rocket: FireworkRocket) => {
      const count = 90 + Math.floor(Math.random() * 60);
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 1.2 + Math.random() * 5.2;
        particles.push({
          x: rocket.x,
          y: rocket.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.008 + Math.random() * 0.012,
          color: rocket.color,
          size: 1.4 + Math.random() * 2.2,
        });
      }
    };

    const launch = (now: number) => {
      soundRef.current?.launch();
      rockets.push({
        x: window.innerWidth * (0.08 + Math.random() * 0.84),
        y: window.innerHeight + 10,
        targetY: window.innerHeight * (0.12 + Math.random() * 0.38),
        speed: 9 + Math.random() * 5,
        color: FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)] ?? "#f2c94c",
      });
      lastLaunch = now;
    };

    // Opening salvo so the sky lights up the moment the overlay appears.
    launch(startedAt);
    launch(startedAt);
    launch(startedAt);

    const frame = (now: number) => {
      const elapsed = now - startedAt;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      if (!reducedMotion && elapsed < showMs) {
        if (now - lastLaunch > 380) launch(now);
        if (elapsed > showMs - 1800 && Math.random() < 0.25) launch(now);
      }

      for (let i = rockets.length - 1; i >= 0; i--) {
        const rocket = rockets[i]!;
        rocket.y -= rocket.speed;
        ctx.beginPath();
        ctx.arc(rocket.x, rocket.y, 2.6, 0, Math.PI * 2);
        ctx.fillStyle = rocket.color;
        ctx.shadowBlur = 14;
        ctx.shadowColor = rocket.color;
        ctx.fill();
        ctx.shadowBlur = 0;
        if (rocket.y <= rocket.targetY) {
          soundRef.current?.explode();
          explode(rocket);
          rockets.splice(i, 1);
        }
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]!;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.045;
        p.vx *= 0.985;
        p.alpha -= p.decay;
        if (p.alpha <= 0 || p.y > window.innerHeight + 20) {
          particles.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = Math.max(p.alpha, 0);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 8;
        ctx.shadowColor = p.color;
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.globalAlpha = 1;
      }

      if (elapsed < showMs + 1600) {
        raf = requestAnimationFrame(frame);
      }
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
    // `mounted` is a dependency because moving the overlay into the portal
    // swaps in a fresh canvas element; the loop must restart on the new one.
  }, [showKey, mounted]);

  if (showKey === 0) return null;

  const overlay = (
    <div
      className="new-year-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Happy New Year 2027 celebration"
      onClick={onClose}
    >
      <canvas ref={canvasRef} className="new-year-overlay__canvas" aria-hidden="true" />
      <span className="new-year-overlay__rain" aria-hidden="true">
        {Array.from({ length: 42 }, (_, i) => (
          <span
            key={i}
            className="new-year-overlay__confetti"
            style={
              {
                left: `${(i * 37 + 11) % 100}%`,
                animationDelay: `${-((i * 13) % 12)}s`,
                animationDuration: `${5.5 + ((i * 7) % 5)}s`,
                backgroundColor: FIREWORK_COLORS[i % FIREWORK_COLORS.length],
              } as CSSProperties
            }
          />
        ))}
      </span>
      <div className="new-year-overlay__card">
        <p className="new-year-overlay__eyebrow">
          <PartyPopper aria-hidden="true" /> PublishRank celebrates with you
        </p>
        <p className="new-year-overlay__title" aria-hidden="true">
          Happy New Year <span>2027</span>
        </p>
        <p className="new-year-overlay__text">
          A new year, a faster way to publish, and a site ready to be found. May 2027 bring your
          WordPress site more readers, more customers, and searches that end at your door.
        </p>
        <button
          ref={closeRef}
          type="button"
          className="new-year-overlay__button"
          onClick={(event) => {
            event.stopPropagation();
            onClose();
          }}
        >
          <Sparkles aria-hidden="true" /> Back to the celebration
        </button>
        <button
          type="button"
          className="new-year-overlay__sound"
          aria-pressed={soundOn}
          aria-label={soundOn ? "Mute celebration sound" : "Unmute celebration sound"}
          onClick={(event) => {
            event.stopPropagation();
            if (soundOn) {
              soundRef.current?.stop();
              soundRef.current = null;
              setSoundOn(false);
            } else {
              soundRef.current = createNewYearCelebrationSound();
              setSoundOn(true);
            }
          }}
        >
          {soundOn ? <Volume2 aria-hidden="true" /> : <VolumeX aria-hidden="true" />}
          <span>{soundOn ? "Sound on" : "Sound off"}</span>
        </button>
        <p className="new-year-overlay__hint">Tap anywhere to return</p>
      </div>
    </div>
  );

  return mounted ? createPortal(overlay, document.body) : overlay;
}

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
  const [celebrationKey, setCelebrationKey] = useState(0);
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

  useEffect(() => {
    if (celebrationKey === 0) return;
    const id = window.setTimeout(() => setCelebrationKey(0), 9000);
    return () => window.clearTimeout(id);
  }, [celebrationKey]);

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
      if (next.every(Boolean)) setCelebrationKey((key) => key + 1);
      return next;
    });
  };

  const celebrate = () => setCelebrationKey((key) => key + 1);
  const closeCelebration = () => setCelebrationKey(0);

  const countdownUnits = [
    { value: countdown.days, label: "Days" },
    { value: countdown.hours, label: "Hours" },
    { value: countdown.minutes, label: "Minutes" },
    { value: countdown.seconds, label: "Seconds" },
  ];

  return (
    <section className="new-year-2027-home-banner" aria-labelledby="new-year-home-title">
      <NewYearSnow className="new-year-snow new-year-snow--hero" count={30} />
      <NewYearCelebrationOverlay showKey={celebrationKey} onClose={closeCelebration} />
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
            <button
              type="button"
              className="new-year-2027-home-banner__cta new-year-celebrate-button"
              onClick={celebrate}
              aria-haspopup="dialog"
            >
              <PartyPopper aria-hidden="true" /> Celebrate 2027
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
