import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SeoJourneyAnimation } from "@/components/seo-journey-animation";

afterEach(() => vi.restoreAllMocks());

describe("SEO journey animation", () => {
  it("renders an illustrative crawl-to-search workflow with an accessible pause control", () => {
    render(<SeoJourneyAnimation />);

    expect(screen.getByRole("heading", { name: "Find a useful URL" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Request the page" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Read page signals" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Choose what to show" })).toBeInTheDocument();
    expect(
      screen.getByText(
        /search engines control crawling, indexing, result appearance and rankings/i,
      ),
    ).toBeInTheDocument();

    const pauseButton = screen.getByRole("button", { name: "Pause SEO workflow animation" });
    expect(pauseButton).toBeEnabled();
    fireEvent.click(pauseButton);

    expect(screen.getByRole("button", { name: "Play SEO workflow animation" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });

  it("disables automatic motion when the operating system requests reduced motion", () => {
    vi.spyOn(window, "matchMedia").mockReturnValue({
      matches: true,
      media: "(prefers-reduced-motion: reduce)",
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    });

    render(<SeoJourneyAnimation />);

    expect(
      screen.getByRole("button", {
        name: "Animation disabled by your reduced-motion preference",
      }),
    ).toBeDisabled();
  });
});
