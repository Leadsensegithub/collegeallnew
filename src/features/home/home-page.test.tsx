// @vitest-environment jsdom
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ImgHTMLAttributes } from "react";
import { renderToString } from "react-dom/server";
import { beforeAll, describe, expect, it, vi } from "vitest";

import { ApplyEnquiryDialog } from "./components/apply-enquiry-dialog";
import { AdmissionJourney } from "./components/admission-journey";
import { HeroSearchBar } from "./components/hero/hero-search-bar";
import { PopularCoursesSection } from "./components/popular-courses-section";
import { UniversityDirectoryDialog } from "./components/university-directory-dialog";
import { buildTopCourseCards } from "./data/homepage-sections-data";
import { HomePage } from "./home-page";

beforeAll(() => {
  if (typeof globalThis.IntersectionObserver === "undefined") {
    globalThis.IntersectionObserver = class IntersectionObserver {
      readonly root = null;
      readonly rootMargin = "0px";
      readonly thresholds = [0];
      constructor(private readonly callback: IntersectionObserverCallback) {}
      observe(target: Element) {
        this.callback(
          [{ isIntersecting: true, target } as IntersectionObserverEntry],
          this as unknown as globalThis.IntersectionObserver,
        );
      }
      unobserve() {}
      disconnect() {}
      takeRecords() {
        return [];
      }
    };
  }
});

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
}));

vi.mock("@/components/layout/copyright-year", () => ({
  CopyrightYear: () => <span>2026</span>,
}));

vi.mock("next/image", () => ({
  default: ({
    priority: _priority,
    fill: _fill,
    unoptimized: _unoptimized,
    alt,
    src,
    ...rest
  }: ImgHTMLAttributes<HTMLImageElement> & {
    priority?: boolean;
    fill?: boolean;
    unoptimized?: boolean;
  }) => {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={typeof src === "string" ? src : ""} alt={alt ?? ""} {...rest} />;
  },
}));

describe("HomePage", () => {
  it("renders key homepage landmarks and partner sections", () => {
    const { container } = render(<HomePage />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /Find the right university\.\s*Choose the right course\./,
      }),
    ).toBeDefined();
    expect(
      screen.queryByRole("heading", { level: 2, name: /Top Universities\s*in Tamil Nadu/ }),
    ).toBeNull();
    expect(
      screen.getByRole("heading", { level: 2, name: /Why Choose CollegeAll\?/ }),
    ).toBeDefined();
    expect(screen.getByRole("link", { name: /Explore Courses/ }).getAttribute("href")).toBe(
      "/courses/",
    );
    expect(screen.getByRole("heading", { level: 2, name: "Admission Journey" })).toBeDefined();
    const journeySection = container.querySelector("#admission-journey") as HTMLElement;
    const stepLists = within(journeySection).getAllByRole("list", {
      name: "5 admission stages",
    });
    expect(stepLists).toHaveLength(2);
    const desktopList = stepLists[0]!;
    const stepTitles = within(desktopList)
      .getAllByRole("heading", { level: 3 })
      .map((heading) => heading.textContent);
    expect(stepTitles).toEqual([
      "Submit Your Query",
      "Get Personalized Counselling",
      "Fill Application Form",
      "Check Your Scholarship Eligibility",
      "Submit Documents & Get Enrolled",
    ]);
    expect(journeySection.querySelectorAll(".aj-track-dot")).toHaveLength(5);
    expect(within(journeySection).getByText("Your admission journey")).toBeDefined();
    expect(within(journeySection).getByText("You are enrolled")).toBeDefined();
    expect(within(journeySection).getAllByText("START").length).toBeGreaterThanOrEqual(1);
    expect(within(journeySection).getAllByText("FINISH").length).toBeGreaterThanOrEqual(1);
    expect(
      screen.getByRole("heading", { level: 2, name: /Real Stories\.\s*Real Success\./ }),
    ).toBeDefined();
    expect(screen.getByRole("contentinfo")).toBeDefined();
  });
});

describe("HeroSearchBar", () => {
  it("filters universities and courses and handles empty matches", async () => {
    const user = userEvent.setup();
    render(<HeroSearchBar />);

    const input = screen.getByRole("searchbox", { name: "Search universities or courses" });
    await user.type(input, "LIBA");
    expect(screen.getByRole("region", { name: "Search results" })).toBeDefined();
    expect(screen.getByText("LIBA")).toBeDefined();

    await user.click(screen.getByRole("button", { name: "Clear search" }));
    expect(screen.queryByRole("region", { name: "Search results" })).toBeNull();

    await user.type(input, "zzzz-not-found");
    expect(screen.getByText(/No direct match/)).toBeDefined();
  });
});

describe("UniversityDirectoryDialog", () => {
  it("opens partner directory with Tamil Nadu and partner universities", async () => {
    const user = userEvent.setup();
    render(<UniversityDirectoryDialog />);

    await user.click(screen.getByRole("button", { name: /View All Universities/ }));
    expect(screen.getByRole("dialog", { name: "Partner Universities" })).toBeDefined();
    expect(screen.getByText("Bharathidasan University")).toBeDefined();
    expect(screen.getByText("LIBA")).toBeDefined();
  });
});

describe("ApplyEnquiryDialog", () => {
  it("validates required fields and submits valid enquiries", async () => {
    const user = userEvent.setup();
    render(<ApplyEnquiryDialog defaultCourse="MBA" />);

    await user.click(screen.getByRole("button", { name: /Apply Now/ }));
    expect(screen.getByRole("dialog", { name: "Apply for Admission Guidance" })).toBeDefined();

    await user.click(screen.getByRole("button", { name: /Submit Application/ }));
    expect(screen.getByText("Enter your full name.")).toBeDefined();
    expect(screen.getByText("Enter a valid email address.")).toBeDefined();
    expect(screen.getByText("Enter a valid 10-digit mobile number.")).toBeDefined();

    await user.type(screen.getByRole("textbox", { name: /Full Name/ }), "Aarav Kumar");
    await user.type(screen.getByRole("textbox", { name: /Email/ }), "aarav@example.com");
    await user.type(screen.getByRole("textbox", { name: /Mobile Number/ }), "9876543210");
    await user.click(screen.getByRole("button", { name: /Submit Application/ }));

    expect(screen.getByRole("heading", { name: "Enquiry Submitted" })).toBeDefined();
  });
});

describe("PopularCoursesSection", () => {
  it("groups by course under each level, shows university count/single tag, links multi-uni courses to /courses/<slug>/ and single ones to detail", async () => {
    window.history.replaceState(null, "", "/");
    const user = userEvent.setup();
    const cards = buildTopCourseCards();
    render(<PopularCoursesSection courses={cards} />);

    const pgBtn = screen.getByRole("button", { name: /^PG Courses/i });
    const execBtn = screen.getByRole("button", { name: /^Executive & Certification/i });
    const doctorateBtn = screen.getByRole("button", { name: /^Doctorate/i });
    const ugBtn = screen.getByRole("button", { name: /^UG Courses/i });
    expect(pgBtn.getAttribute("aria-pressed")).toBe("true");
    expect(execBtn.getAttribute("aria-pressed")).toBe("false");
    expect(doctorateBtn.getAttribute("aria-pressed")).toBe("false");
    expect(ugBtn.getAttribute("aria-pressed")).toBe("false");

    // Type chip row removed and sidebar buttons show only name + sub-label.
    expect(screen.queryByRole("button", { name: "All PG Courses" })).toBeNull();
    expect(pgBtn.textContent).toBe("PG CoursesAfter Graduation");

    expect(document.querySelectorAll("#top-courses .tc-card")).toHaveLength(6);
    const onlineMbaLink = screen.getByRole("link", { name: /Online MBA/i });
    expect(onlineMbaLink.getAttribute("href")).toBe("/courses/online-mba/");
    const onlineMbaHeader = onlineMbaLink.querySelector(".tc-card-header.is-management");
    expect(onlineMbaHeader).not.toBeNull();
    expect(onlineMbaHeader?.querySelector("svg.tc-type-icon")).not.toBeNull();
    expect(onlineMbaHeader?.querySelector(".tc-duration-pill")?.textContent).toContain("2 Years");
    expect(onlineMbaLink.querySelector(".tc-offered-by")?.textContent).toBe("OFFERED BY");
    expect(onlineMbaLink.querySelectorAll(".tc-uni-logo-img")).toHaveLength(3);
    expect(onlineMbaLink.textContent).toContain("BDU · HITS · AMRITA");
    expect(onlineMbaLink.querySelector(".tc-footer-label-desktop")?.textContent).toBe(
      "View full details",
    );
    expect(onlineMbaLink.querySelector(".tc-footer-label-mobile")?.textContent).toBe(
      "View details",
    );

    const pgdmLink = screen.getByRole("link", { name: /\bPGDM\b/i });
    expect(pgdmLink.getAttribute("href")).toBe("/courses/pgdm/");
    expect(pgdmLink.textContent).toContain("LIBA");

    const onlineMscLink = screen.getByRole("link", { name: /Online M\.Sc/i });
    expect(onlineMscLink.getAttribute("href")).toBe(
      "/universities/hindustan-university/online-msc/",
    );
    expect(onlineMscLink.querySelector(".tc-card-header.is-tech")).not.toBeNull();
    expect(onlineMscLink.textContent).toContain("HITS");

    expect(screen.getByRole("link", { name: /View all 16 courses/i }).getAttribute("href")).toBe(
      "/courses/?level=pg",
    );

    await user.click(doctorateBtn);
    expect(doctorateBtn.getAttribute("aria-pressed")).toBe("true");
    expect(window.location.search).toBe("?level=doctorate");
    expect(document.querySelectorAll("#top-courses .tc-card")).toHaveLength(1);
    const dbaLink = screen.getByRole("link", { name: /Online DBA/i });
    expect(dbaLink.getAttribute("href")).toBe("/courses/online-dba/");
    expect(dbaLink.querySelector(".tc-card-header.is-executive")).not.toBeNull();
    const dbaInitials = Array.from(dbaLink.querySelectorAll(".tc-uni-initials")).map(
      (el) => el.textContent,
    );
    expect(dbaInitials).toEqual(["GG", "RB", "EU"]);
    expect(dbaLink.querySelector(".tc-uni-more-badge")?.textContent).toBe("+3");
    expect(dbaLink.querySelector(".tc-uni-names")?.textContent).toBe(
      "Golden Gate University · Rushford Business School + 4 more",
    );
    expect(dbaLink.querySelector(".tc-duration-pill")).toBeNull();
    expect(dbaLink.textContent).toContain("Doctor of Business Administration");
    expect(screen.queryByText(/Honorary/i)).toBeNull();
    expect(screen.getByRole("link", { name: /View all 6 courses/i }).getAttribute("href")).toBe(
      "/courses/?level=doctorate",
    );

    await user.click(ugBtn);
    expect(ugBtn.getAttribute("aria-pressed")).toBe("true");
    expect(window.location.search).toBe("?level=ug");
    expect(document.querySelectorAll("#top-courses .tc-card")).toHaveLength(4);
    expect(screen.getByRole("link", { name: /Online BA/i }).getAttribute("href")).toBe(
      "/universities/bharathidasan-university/ba-english/",
    );
    expect(screen.getByRole("link", { name: /View all 9 courses/i }).getAttribute("href")).toBe(
      "/courses/?level=ug",
    );

    await user.click(execBtn);
    expect(window.location.search).toBe("?level=executive");
    expect(document.querySelectorAll("#top-courses .tc-card")).toHaveLength(2);
    expect(screen.getByRole("link", { name: /View all 9 courses/i }).getAttribute("href")).toBe(
      "/courses/?level=executive",
    );

    pgBtn.focus();
    await user.keyboard("{ArrowDown}");
    expect(document.activeElement?.textContent).toContain("Executive & Certification");
  });

  it("initializes selected level from ?level= query param", () => {
    window.history.replaceState(null, "", "/?level=doctorate");
    const cards = buildTopCourseCards();
    render(<PopularCoursesSection courses={cards} />);

    expect(screen.getByRole("button", { name: /^Doctorate/i }).getAttribute("aria-pressed")).toBe(
      "true",
    );
    expect(screen.getByText("Online DBA")).toBeDefined();
    expect(screen.getByRole("link", { name: /View all 6 courses/i }).getAttribute("href")).toBe(
      "/courses/?level=doctorate",
    );
    window.history.replaceState(null, "", "/");
  });

  it("hydrates server HTML on the client without attribute or class mismatches", () => {
    window.history.replaceState(null, "", "/");
    const cards = buildTopCourseCards();
    const OriginalObserver = globalThis.IntersectionObserver;
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    try {
      Reflect.deleteProperty(globalThis, "IntersectionObserver");
      const serverHtml = renderToString(<PopularCoursesSection courses={cards} />);
      globalThis.IntersectionObserver = OriginalObserver;

      const container = document.createElement("div");
      container.innerHTML = serverHtml;
      document.body.appendChild(container);

      render(<PopularCoursesSection courses={cards} />, { container, hydrate: true });
      expect(errorSpy).not.toHaveBeenCalled();

      container.remove();
    } finally {
      globalThis.IntersectionObserver = OriginalObserver;
      errorSpy.mockRestore();
    }
  });
});

describe("AdmissionJourney", () => {
  it("reveals desktop roadmap items in queued order on intersection, unobserves immediately, and never hides on scroll back", () => {
    const callbacks: IntersectionObserverCallback[] = [];
    const observedTargets: Element[] = [];
    const unobservedTargets: Element[] = [];
    const OriginalObserver = globalThis.IntersectionObserver;
    const originalMatchMedia = window.matchMedia;

    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query === "(min-width: 769px)",
      media: query,
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    globalThis.IntersectionObserver = class {
      constructor(cb: IntersectionObserverCallback) {
        callbacks.push(cb);
      }
      observe(target: Element) {
        observedTargets.push(target);
      }
      unobserve(target: Element) {
        unobservedTargets.push(target);
      }
      disconnect() {}
      takeRecords() {
        return [];
      }
    } as unknown as typeof IntersectionObserver;

    const getBoundingRectSpy = vi
      .spyOn(HTMLElement.prototype, "getBoundingClientRect")
      .mockImplementation(() => ({
        top: 1500,
        bottom: 1800,
        left: 0,
        right: 1200,
        width: 1200,
        height: 234,
        x: 0,
        y: 1500,
        toJSON: () => ({}),
      }));

    try {
      const { container } = render(<AdmissionJourney />);
      const startNode = container.querySelector(
        ".aj-desktop [data-reveal-order='0']",
      ) as HTMLElement;
      const cards = Array.from(container.querySelectorAll(".aj-desktop .aj-card-col"));
      const dots = Array.from(container.querySelectorAll(".aj-desktop .aj-track-dot"));
      const segments = Array.from(container.querySelectorAll(".aj-desktop .aj-track-seg"));
      const finishNode = container.querySelector(
        ".aj-desktop [data-reveal-order='6']",
      ) as HTMLElement;

      expect(cards).toHaveLength(5);
      expect(dots).toHaveLength(5);
      expect(segments).toHaveLength(6);
      // 1 START + 5 cards + 1 FINISH anchor nodes observed
      expect(observedTargets).toHaveLength(7);
      expect(startNode.classList.contains("is-in")).toBe(false);

      const desktopCb = callbacks[0]!;
      desktopCb(
        observedTargets.map(
          (target) =>
            ({
              isIntersecting: true,
              target,
              boundingClientRect: { top: 200, bottom: 400 },
            }) as unknown as IntersectionObserverEntry,
        ),
        {} as IntersectionObserver,
      );

      expect(unobservedTargets).toHaveLength(7);
      expect(startNode.classList.contains("is-in")).toBe(true);
      expect(startNode.style.getPropertyValue("--d")).toBe("0ms");
      expect((cards[0] as HTMLElement).classList.contains("is-in")).toBe(true);
      expect((cards[0] as HTMLElement).style.getPropertyValue("--d")).toBe("120ms");
      expect((dots[0] as unknown as SVGElement).classList.contains("is-in")).toBe(true);
      expect((dots[0] as unknown as SVGElement).style.getPropertyValue("--d")).toBe("120ms");
      expect((segments[0] as unknown as SVGElement).classList.contains("is-in")).toBe(true);
      expect((segments[0] as unknown as SVGElement).style.getPropertyValue("--d")).toBe("120ms");
      expect((segments[5] as unknown as SVGElement).classList.contains("is-in")).toBe(true);
      expect((segments[5] as unknown as SVGElement).style.getPropertyValue("--d")).toBe("720ms");
      expect(finishNode.classList.contains("is-in")).toBe(true);
      expect(finishNode.style.getPropertyValue("--d")).toBe("720ms");

      // Subsequent non-intersecting notifications never remove is-in.
      desktopCb(
        observedTargets.map(
          (target) =>
            ({
              isIntersecting: false,
              target,
              boundingClientRect: { top: -200, bottom: 0 },
            }) as unknown as IntersectionObserverEntry,
        ),
        {} as IntersectionObserver,
      );
      expect(startNode.classList.contains("is-in")).toBe(true);
      expect(finishNode.classList.contains("is-in")).toBe(true);
    } finally {
      getBoundingRectSpy.mockRestore();
      globalThis.IntersectionObserver = OriginalObserver;
      window.matchMedia = originalMatchMedia;
    }
  });

  it("marks all roadmap items is-in immediately without animation when page loads past section", () => {
    const OriginalObserver = globalThis.IntersectionObserver;
    const originalMatchMedia = window.matchMedia;

    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query === "(min-width: 769px)",
      media: query,
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    const getBoundingRectSpy = vi
      .spyOn(HTMLElement.prototype, "getBoundingClientRect")
      .mockImplementation(() => ({
        top: -500,
        bottom: -200,
        left: 0,
        right: 1200,
        width: 1200,
        height: 234,
        x: 0,
        y: -500,
        toJSON: () => ({}),
      }));

    try {
      const { container } = render(<AdmissionJourney />);
      const cards = Array.from(container.querySelectorAll(".aj-desktop .aj-card-col"));
      expect(
        cards.every((c) => c.classList.contains("is-in") && c.classList.contains("is-instant")),
      ).toBe(true);
    } finally {
      getBoundingRectSpy.mockRestore();
      globalThis.IntersectionObserver = OriginalObserver;
      window.matchMedia = originalMatchMedia;
    }
  });
});
