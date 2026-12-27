import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Download, Film } from "lucide-react";
import { PageFrame } from "@/components/site-shell";
import { Button } from "@/components/ui/button";
import { absoluteUrl, CURRENT_RELEASE, SITE_NAME, SITE_URL } from "@/lib/site";
import { DEMO_VIDEO_320, PRODUCT_VIDEO, RELEASE_VIDEO_226 } from "@/lib/promo-video";
import { pageSeo } from "@/lib/page-seo";

type VideoDetails = typeof PRODUCT_VIDEO | typeof RELEASE_VIDEO_226 | typeof DEMO_VIDEO_320;

function videoObjectFor(video: VideoDetails, fragment: string) {
  return {
    "@type": "VideoObject",
    "@id": `${SITE_URL}${video.path}#${fragment}`,
    name: video.title,
    description: video.description,
    thumbnailUrl: [absoluteUrl(video.thumbnailPath)],
    uploadDate: video.uploadDate,
    duration: video.durationIso,
    contentUrl: absoluteUrl(video.filePath),
    encodingFormat: "video/mp4",
    creator: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
  };
}

const releaseVideoSchema = videoObjectFor(RELEASE_VIDEO_226, "whats-new-2-26-0");
const introductionVideoSchema = videoObjectFor(PRODUCT_VIDEO, "product-introduction");
const demoVideoSchema = videoObjectFor(DEMO_VIDEO_320, "demo-3-2-0");

export const Route = createFileRoute("/video")({
  head: () =>
    pageSeo("/video", DEMO_VIDEO_320.title, DEMO_VIDEO_320.description, {
      rawTitle: true,
      image: DEMO_VIDEO_320.thumbnailPath,
      imageWidth: 1920,
      imageHeight: 1080,
      imageAlt:
        "PublishRank 3.2.0 demo showing Smart Coach in the WordPress editor",
      extraSchema: [demoVideoSchema, releaseVideoSchema, introductionVideoSchema],
    }),
  component: VideoWatchPage,
});

function VideoWatchPage() {
  return (
    <PageFrame>
      <article className="site-width py-10 md:py-16">
        <header className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand">
            Current release demo · PublishRank 3.2.0 · 7m 45s captioned tour
          </p>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight md:text-5xl">
            PublishRank 3.2.0 demo
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Watch the free WordPress SEO plugin in action: the 12-step Setup Wizard, Site
            Navigation schema with your own page names, Smart Coach in the editor, Schema Studio
            templates on desktop and phone, and the Arabic right-to-left interface. The video has
            on-screen captions and no spoken audio.
          </p>
        </header>

        <section aria-label="PublishRank 3.2.0 demo video" className="mx-auto mt-9 max-w-5xl">
          <figure className="overflow-hidden rounded-3xl border bg-card shadow-lg">
            <video
              className="block h-auto max-h-[78vh] w-full bg-black"
              controls
              playsInline
              preload="metadata"
              poster={DEMO_VIDEO_320.thumbnailPath}
              width={1920}
              height={1080}
              aria-label={DEMO_VIDEO_320.title}
            >
              <source src={DEMO_VIDEO_320.filePath} type="video/mp4" />
              Your browser does not support HTML video. You can download the MP4 below.
            </video>
            <figcaption className="grid gap-6 p-5 md:grid-cols-[1fr_auto] md:items-center md:p-7">
              <div>
                <p className="flex items-center gap-2 text-sm font-bold text-brand">
                  <Film aria-hidden="true" className="size-4" /> PublishRank SEO 3.2.0 · 7m 45s ·
                  captioned
                </p>
                <p className="mt-2 max-w-3xl leading-relaxed text-muted-foreground">
                  A complete walkthrough of the current release: setup, schema, Smart Coach and
                  languages. The same demo is linked from the{" "}
                  <a
                    className="font-semibold text-brand underline underline-offset-4"
                    href="https://wordpress.org/plugins/publishrank/"
                  >
                    WordPress.org listing
                  </a>{" "}
                  and the GitHub repository.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button asChild className="rounded-full">
                  <a href={DEMO_VIDEO_320.filePath} download>
                    <Download aria-hidden="true" /> Download the MP4
                  </a>
                </Button>
                <Button asChild variant="outline" className="rounded-full">
                  <Link to="/changelog">
                    3.2.0 release notes <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </figcaption>
          </figure>
        </section>

        <section aria-labelledby="demo-video-summary" className="mx-auto mt-8 max-w-4xl">
          <details className="rounded-2xl border bg-card p-5">
            <summary id="demo-video-summary" className="cursor-pointer font-bold">
              PublishRank 3.2.0 demo chapters
            </summary>
            <ul className="mt-4 grid gap-3 pl-5 leading-relaxed text-muted-foreground sm:grid-cols-2">
              <li>
                <strong>Setup Wizard:</strong> publisher identity, site type and recommended
                settings applied only if you tick the box.
              </li>
              <li>
                <strong>Site Navigation:</strong> your own names for pages, drag-and-drop order and
                a live SiteNavigationElement schema preview.
              </li>
              <li>
                <strong>Smart Coach:</strong> what searchers want, a headline check and next steps
                most important first — in the block and Classic Editor.
              </li>
              <li>
                <strong>Schema Studio and languages:</strong> 75 templates on desktop and phone,
                automatic year, and the Arabic right-to-left interface (14 languages).
              </li>
            </ul>
          </details>
        </section>

        <section
          aria-label="Historical PublishRank 2.26.0 interface video"
          className="mx-auto mt-14 max-w-5xl"
        >
          <header className="mx-auto mb-6 max-w-3xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand">
              Historical interface tour · PublishRank 2.26.0 · 90-second video
            </p>
            <h2 className="mt-3 text-3xl font-extrabold">Historical video: PublishRank 2.26.0</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              This 90-second video shows the 2.26.0 interface and is retained as historical product
              context.
            </p>
          </header>
          <figure className="overflow-hidden rounded-3xl border bg-card shadow-lg">
            <video
              className="block h-auto max-h-[78vh] w-full bg-black"
              controls
              playsInline
              preload="metadata"
              poster={RELEASE_VIDEO_226.thumbnailPath}
              width={1920}
              height={1080}
              aria-label={RELEASE_VIDEO_226.title}
            >
              <source src={RELEASE_VIDEO_226.filePath} type="video/mp4" />
              Your browser does not support HTML video. You can download the MP4 below.
            </video>
            <figcaption className="grid gap-6 p-5 md:grid-cols-[1fr_auto] md:items-center md:p-7">
              <div>
                <p className="flex items-center gap-2 text-sm font-bold text-brand">
                  <Film aria-hidden="true" className="size-4" /> PublishRank SEO 2.26.0 · 90 seconds
                </p>
                <p className="mt-2 max-w-3xl leading-relaxed text-muted-foreground">
                  A visual walkthrough of the 2.26.0 interface and release highlights. Video claims
                  are presented as product context; the release notes describe capabilities and
                  testing scope in detail.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button asChild className="rounded-full">
                  <a href={RELEASE_VIDEO_226.filePath} download>
                    <Download aria-hidden="true" /> Download the MP4
                  </a>
                </Button>
                <Button asChild variant="outline" className="rounded-full">
                  <Link to="/changelog">
                    Release notes <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </figcaption>
          </figure>
        </section>

        <section aria-labelledby="release-video-summary" className="mx-auto mt-8 max-w-4xl">
          <details className="rounded-2xl border bg-card p-5">
            <summary id="release-video-summary" className="cursor-pointer font-bold">
              Historical 2.26.0 video topics
            </summary>
            <ul className="mt-4 grid gap-3 pl-5 leading-relaxed text-muted-foreground sm:grid-cols-2">
              <li>
                Schema Studio templates for 246 catalogued Schema.org types and live JSON-LD
                previews.
              </li>
              <li>
                Schema diagnostics for syntax, vocabulary, values, links and connected references.
              </li>
              <li>Local SEO profiles for up to 50 locations, with their own details and pages.</li>
              <li>
                Updated setup wizard, richer previews and improvements to Arabic, Urdu and non-Latin
                content.
              </li>
            </ul>
          </details>
        </section>

        <section aria-labelledby="intro-video-heading" className="mx-auto mt-14 max-w-5xl">
          <header className="mx-auto mb-6 max-w-3xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand">
              Short introduction · 15 seconds
            </p>
            <h2 id="intro-video-heading" className="mt-3 text-3xl font-extrabold">
              Meet PublishRank
            </h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              The concise, text-led introduction remains available as an overview of PublishRank's
              publishing roots.
            </p>
          </header>
          <figure className="grid gap-4 rounded-3xl border bg-card p-4 shadow-lg md:grid-cols-[minmax(0,1fr)_minmax(18rem,0.85fr)] md:items-center md:p-7">
            <video
              className="mx-auto block max-h-[70vh] w-auto max-w-full rounded-2xl bg-black shadow-md"
              controls
              playsInline
              preload="metadata"
              poster={PRODUCT_VIDEO.thumbnailPath}
              width={1080}
              height={1920}
              aria-label={PRODUCT_VIDEO.title}
            >
              <source src={PRODUCT_VIDEO.filePath} type="video/mp4" />
              Your browser does not support HTML video. You can download the MP4 below.
            </video>
            <figcaption className="space-y-4 px-2 py-3 md:px-4">
              <p className="flex items-center gap-2 text-sm font-bold text-brand">
                <Film aria-hidden="true" className="size-4" /> 15-second product introduction
              </p>
              <p className="leading-relaxed text-muted-foreground">
                This earlier creative foregrounds publishers and newsroom workflows. PublishRank SEO
                is now positioned for the full range of WordPress websites, including businesses and
                online stores.
              </p>
              <Button asChild variant="outline" className="rounded-full">
                <a href={PRODUCT_VIDEO.filePath} download>
                  <Download aria-hidden="true" /> Download the introduction
                </a>
              </Button>
            </figcaption>
          </figure>
        </section>

        <nav
          aria-label="Related PublishRank pages"
          className="mx-auto mt-9 flex max-w-3xl flex-wrap justify-center gap-5 text-sm font-bold"
        >
          <Link className="text-brand underline underline-offset-4" to="/download">
            Download the free plugin
          </Link>
          <Link className="text-brand underline underline-offset-4" to="/install">
            Follow the installation guide
          </Link>
          <Link className="text-brand underline underline-offset-4" to="/changelog">
            Read the {CURRENT_RELEASE} release notes
          </Link>
        </nav>
      </article>
    </PageFrame>
  );
}
