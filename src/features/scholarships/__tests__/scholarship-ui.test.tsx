// @vitest-environment jsdom
import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { CourseDetailView } from "@/features/universities/components/course-detail-view";
import { getCourseBundleBySlugs } from "@/features/universities/data/catalog";
import { LEAD_API_BASE_URL } from "@/services/api/lead-api";

import { ScholarshipApplicationForm } from "../components/scholarship-application-form";
import { ScholarshipFloatingWidget } from "../components/scholarship-floating-widget";
import type { ScholarshipProgrammeContext } from "../schemas";

const SAMPLE_PROGRAMME: ScholarshipProgrammeContext = {
  universityId: "bharathidasan",
  universitySlug: "bharathidasan-university",
  universityName: "Bharathidasan University",
  programmeId: "bdu-mba",
  programmeSlug: "mba-master-of-business-administration",
  programmeName: "Online MBA — Master of Business Administration",
  programmeFee: "₹91,000",
  programmeUrl: "/universities/bharathidasan-university/mba-master-of-business-administration/",
};

describe("Scholarship CTA in CourseDetailView", () => {
  it("renders the scholarship CTA inside the Fee card across multiple universities without adding it to Overview", () => {
    for (const [uniSlug, courseSlug] of [
      ["bharathidasan-university", "mba-master-of-business-administration"],
      ["amrita-university", "online-mba"],
      ["golden-gate-university", "online-dba"],
    ] as const) {
      const bundle = getCourseBundleBySlugs(uniSlug, courseSlug);
      expect(bundle).toBeDefined();

      const { container, unmount } = render(<CourseDetailView bundle={bundle!} />);
      const feeCard = container.querySelector(".m-c-desktop-only .cb-fee-card") as HTMLElement;
      const overviewCard = container.querySelector(
        ".m-c-desktop-only .cb-overview-card",
      ) as HTMLElement;

      expect(feeCard).not.toBeNull();
      expect(within(feeCard).getByText("Looking for a scholarship?")).toBeDefined();
      expect(within(feeCard).getByText("Check your eligibility in 1 minute")).toBeDefined();

      const ctaLink = within(feeCard).getByRole("link", {
        name: /^Check$/i,
      });
      expect(ctaLink.getAttribute("href")).toBe(
        `/scholarships/apply/?university=${encodeURIComponent(uniSlug)}&program=${encodeURIComponent(courseSlug)}`,
      );
      expect(within(feeCard).getByRole("button", { name: /Talk to a Counsellor/i })).toBeDefined();
      expect(within(overviewCard).queryByText("Looking for a scholarship?")).toBeNull();

      unmount();
    }
  }, 20_000);
});

describe("ScholarshipApplicationForm", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  function fillFormFields() {
    fireEvent.change(screen.getByLabelText(/First Name/i), { target: { value: "Divya" } });
    fireEvent.change(screen.getByLabelText(/Last Name/i), { target: { value: "Menon" } });
    fireEvent.change(screen.getByLabelText(/Phone Number/i), { target: { value: "9876543210" } });
    fireEvent.change(screen.getByLabelText(/Email Address/i), {
      target: { value: "divya.menon@example.com" },
    });
    fireEvent.change(screen.getByLabelText(/UG Percentage/i), { target: { value: "81.5" } });

    // Open Radix Selects by trigger role and select items
    const yearTrigger = screen.getByRole("combobox", { name: /Year of Passing/i });
    fireEvent.keyDown(yearTrigger, { key: "Enter" });
    fireEvent.click(screen.getByRole("option", { name: "2024" }));

    const workTrigger = screen.getByRole("combobox", { name: /Work Experience/i });
    fireEvent.keyDown(workTrigger, { key: "Enter" });
    fireEvent.click(screen.getByRole("option", { name: "1–3 Years" }));
  }

  it("displays automatically captured university and programme info and validates fields before submit", () => {
    render(<ScholarshipApplicationForm initialProgramme={SAMPLE_PROGRAMME} />);

    expect(screen.getByText("Bharathidasan University")).toBeDefined();
    expect(screen.getByText("Online MBA — Master of Business Administration")).toBeDefined();
    expect(screen.getByText("₹91,000")).toBeDefined();

    fireEvent.click(screen.getByRole("button", { name: /Check My Eligibility/i }));

    expect(screen.getByText(/Enter at least 2 characters/i)).toBeDefined();
    expect(screen.getByText(/Enter a valid 10-digit mobile number/i)).toBeDefined();
    expect(screen.getByText(/Enter a valid email address/i)).toBeDefined();
    expect(screen.getByText(/Enter your UG percentage/i)).toBeDefined();
    expect(screen.getByText(/Select a valid year of passing/i)).toBeDefined();
    expect(screen.getByText(/Select your work experience level/i)).toBeDefined();
  });

  it("shows processing state, handles API errors without faking success, and prevents duplicate submissions", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ success: false, message: "Server busy. Please retry." }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }),
    );
    vi.stubGlobal("fetch", fetchMock);

    render(<ScholarshipApplicationForm initialProgramme={SAMPLE_PROGRAMME} />);
    fillFormFields();

    const submitButton = screen.getByRole("button", { name: /Check My Eligibility/i });
    fireEvent.click(submitButton);
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(
        screen.getByText(/Our service is having trouble right now\. Please try again shortly\./i),
      ).toBeDefined();
    });
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(screen.queryByText(/Application Received!/i)).toBeNull();
    expect((screen.getByLabelText(/First Name/i) as HTMLInputElement).value).toBe("Divya");
  });

  it("renders confirmation screen only after confirmed server submission", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({
          success: true,
          message: "SCHOLARSHIP_LEAD_CREATED",
          data: {
            name: "Divya Menon",
            phone: "9876543210",
            bitrix24: { status: "200", lead_id: "1179231", duplicate: false },
          },
        }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      ),
    );
    vi.stubGlobal("fetch", fetchMock);

    render(<ScholarshipApplicationForm initialProgramme={SAMPLE_PROGRAMME} />);
    fillFormFields();

    fireEvent.click(screen.getByRole("button", { name: /Check My Eligibility/i }));

    await waitFor(() => {
      expect(screen.getByRole("heading", { name: "Application Received!" })).toBeDefined();
    });

    const [scholarshipUrl, scholarshipInit] = fetchMock.mock.calls[0]! as [string, RequestInit];
    expect(scholarshipUrl).toBe(`${LEAD_API_BASE_URL}/scholarship-eligibility`);
    const scholarshipSent = JSON.parse(String(scholarshipInit.body)) as Record<string, unknown>;
    expect(scholarshipSent.enquiryType).toBe("scholarship_enquiry");
    expect(scholarshipSent.universityName).toBe(SAMPLE_PROGRAMME.universityName);
    expect(scholarshipSent.programmeName).toBe(SAMPLE_PROGRAMME.programmeName);
    expect(scholarshipSent.ugPercentage).toBe("81.5");
    expect(scholarshipSent.yearOfPassing).toBe("2024");
    expect(scholarshipSent.workExperience).toBe("1–3 Years");
    expect(scholarshipSent.page_url).toBe(window.location.href);

    expect(
      screen.getByText(
        "We received your application. Our counsellor will get back to you with the scholarship eligibility.",
      ),
    ).toBeDefined();
    expect(screen.getByText("1179231")).toBeDefined();
    expect(screen.getByText("Bharathidasan University")).toBeDefined();
    expect(screen.getByText("Online MBA — Master of Business Administration")).toBeDefined();
    expect(screen.queryByText(/Fee Waiver/i)).toBeNull();

    const backLink = screen.getByRole("link", { name: /Back to Programme/i });
    expect(backLink.getAttribute("href")).toBe(SAMPLE_PROGRAMME.programmeUrl);
  });
});

vi.mock("next/navigation", () => ({
  usePathname: () => "/courses",
}));

describe("ScholarshipFloatingWidget", () => {
  afterEach(() => {
    window.localStorage.clear();
    vi.useRealTimers();
  });

  it("initializes a 12-hour persisted countdown, minimizes to a single circular cap icon, reopens expanded badge, and opens existing modal", () => {
    vi.useFakeTimers();
    const baseNow = new Date("2026-12-23T12:00:00+05:30");
    vi.setSystemTime(baseNow);

    const { container, unmount } = render(<ScholarshipFloatingWidget />);

    expect(screen.getByText("Scholarship")).toBeDefined();
    expect(screen.getByText("Apply Now")).toBeDefined();
    expect(screen.getByText("12h : 00m : 00s")).toBeDefined();
    expect(container.querySelectorAll(".ca-sch-fab-wrap").length).toBe(1);

    // Ticks down by 1 second cleanly
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(screen.getByText("11h : 59m : 59s")).toBeDefined();

    // Unmount and advance 60 seconds to verify page refresh continues persisted expiry
    unmount();
    act(() => {
      vi.advanceTimersByTime(60_000);
    });

    const { container: reloadedContainer } = render(<ScholarshipFloatingWidget />);
    expect(screen.getByText("11h : 58m : 59s")).toBeDefined();
    expect(reloadedContainer.querySelectorAll(".ca-sch-fab-wrap").length).toBe(1);

    // Close/minimize collapses into ONE clean circular graduation-cap icon (no text)
    fireEvent.click(screen.getByRole("button", { name: "Minimize scholarship widget" }));
    expect(screen.queryByText("Apply Now")).toBeNull();
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(reloadedContainer.querySelectorAll(".ca-sch-fab-wrap").length).toBe(1);
    const miniButton = screen.getByRole("button", { name: "Open scholarship badge" });
    expect(miniButton.className).toContain("ca-sch-mini-circle");
    expect(miniButton.textContent).toBe("");

    // Clicking the minimized icon reopens the expanded badge without opening modal
    fireEvent.click(miniButton);
    expect(screen.getByText("Apply Now")).toBeDefined();
    expect(screen.queryByRole("dialog")).toBeNull();

    // Clicking the expanded widget opens the existing scholarship eligibility modal
    fireEvent.click(screen.getByRole("button", { name: /Scholarship — Apply Now/i }));
    expect(screen.getByRole("dialog")).toBeDefined();
  });

  it("caps any configured deadline at 12 hours max and handles expiry gracefully", () => {
    vi.useFakeTimers();
    const baseNow = new Date("2026-12-23T12:00:00+05:30");
    vi.setSystemTime(baseNow);

    // Even a 200-hour target must never exceed 12h : 00m : 00s
    const farFutureIso = new Date(baseNow.getTime() + 200 * 3600 * 1000).toISOString();
    const { unmount } = render(<ScholarshipFloatingWidget deadlineIso={farFutureIso} />);
    expect(screen.getByText("12h : 00m : 00s")).toBeDefined();
    unmount();

    // Expired deadline omits countdown cleanly without fabricated timer
    render(<ScholarshipFloatingWidget deadlineIso="2026-12-22T23:59:59+05:30" />);
    expect(screen.getByText("Scholarship")).toBeDefined();
    expect(screen.getByText("Apply Now")).toBeDefined();
    expect(screen.queryByText(/\d+h : \d{2}m : \d{2}s/)).toBeNull();
  });
});
