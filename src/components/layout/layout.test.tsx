// @vitest-environment jsdom
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { APPLY_LINK } from "@/config/navigation";
import { extractUniversitySlugFromPath } from "@/features/universities/client";

import { Footer } from "./footer";
import { Header } from "./header";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
}));

vi.mock("./copyright-year", () => ({
  CopyrightYear: () => <span>2026</span>,
}));

describe("Header", () => {
  it("renders primary navigation with Universities linking directly to /universities/ on desktop and mobile", async () => {
    const user = userEvent.setup();
    render(<Header currentPath="/universities/" />);

    const mainNav = screen.getByRole("navigation", { name: "Main" });
    expect(mainNav).toBeDefined();
    const desktopUniLink = within(mainNav).getByRole("link", { name: "Universities" });
    expect(desktopUniLink.getAttribute("href")).toBe("/universities/");
    expect(desktopUniLink.getAttribute("aria-current")).toBe("page");
    expect(within(mainNav).queryByRole("button", { name: "Universities" })).toBeNull();
    expect(within(mainNav).getByRole("link", { name: "Courses" }).getAttribute("href")).toBe(
      "/courses/",
    );
    expect(within(mainNav).queryByRole("button", { name: "Courses" })).toBeNull();
    expect(screen.getByRole("button", { name: APPLY_LINK.label })).toBeDefined();

    await user.click(screen.getByRole("button", { name: "Open menu" }));
    const menuDialog = screen.getByRole("dialog", { name: "Menu" });
    expect(menuDialog).toBeDefined();
    expect(within(menuDialog).getByText("Your Higher Education Partner")).toBeDefined();

    const mobileNav = within(menuDialog).getByRole("navigation", { name: "Mobile" });
    expect(mobileNav).toBeDefined();
    const mobileUniLink = within(mobileNav).getByRole("link", { name: "Universities" });
    expect(mobileUniLink.getAttribute("href")).toBe("/universities/");
    expect(mobileUniLink.getAttribute("aria-current")).toBe("page");
    expect(within(mobileNav).queryByRole("button", { name: "Universities" })).toBeNull();
    expect(within(mobileNav).queryByText("All Universities")).toBeNull();
    expect(within(mobileNav).queryByText("University Suggestions")).toBeNull();
    expect(within(mobileNav).getByRole("link", { name: "Courses" }).getAttribute("href")).toBe(
      "/courses/",
    );
    expect(within(mobileNav).queryByRole("button", { name: "Courses" })).toBeNull();

    // Counselling CTA triggers existing ApplyEnquiryDialog
    await user.click(within(menuDialog).getByRole("button", { name: "Talk to a Counsellor" }));
    expect(screen.getByRole("dialog", { name: "Talk to a Counsellor" })).toBeDefined();
  });

  it("displays the respective university logo on university and programme routes and falls back to CollegeAll", () => {
    const { rerender } = render(<Header currentPath="/universities/" />);
    const listingLogos = screen.getAllByAltText("CollegeAll home");
    expect(listingLogos).toHaveLength(1);
    expect(listingLogos[0]?.closest("a")?.getAttribute("href")).toBe("/");

    rerender(
      <Header
        currentPath="/universities/bharathidasan-university/"
        universitySlug="bharathidasan-university"
      />,
    );
    const bduLogos = screen.getAllByAltText("Bharathidasan University logo");
    expect(bduLogos).toHaveLength(1);
    expect(bduLogos[0]?.closest("a")?.getAttribute("href")).toBe(
      "/universities/bharathidasan-university/",
    );

    rerender(<Header currentPath="/universities/liba/" universitySlug="liba" />);
    const libaLogos = screen.getAllByAltText(
      "Loyola Institute of Business Administration (LIBA) logo",
    );
    expect(libaLogos).toHaveLength(1);
    expect(libaLogos[0]?.closest("a")?.getAttribute("href")).toBe("/universities/liba/");

    rerender(
      <Header
        currentPath="/universities/amrita-university/online-mba/"
        universitySlug="amrita-university"
      />,
    );
    const amritaLogos = screen.getAllByAltText("Amrita Vishwa Vidyapeetham logo");
    expect(amritaLogos).toHaveLength(1);
    expect(amritaLogos[0]?.closest("a")?.getAttribute("href")).toBe(
      "/universities/amrita-university/",
    );

    rerender(
      <Header
        currentPath="/universities/golden-gate-university/online-dba/"
        universitySlug="golden-gate-university"
      />,
    );
    const gguLogos = screen.getAllByAltText("Golden Gate University logo");
    expect(gguLogos).toHaveLength(1);
    expect(gguLogos[0]?.closest("a")?.getAttribute("href")).toBe(
      "/universities/golden-gate-university/",
    );

    rerender(
      <Header
        currentPath="/universities/rushford-business-school/online-dba/"
        universitySlug="rushford-business-school"
      />,
    );
    const rbsLogos = screen.getAllByAltText("Rushford Business School logo");
    expect(rbsLogos).toHaveLength(1);
    expect(rbsLogos[0]?.closest("a")?.getAttribute("href")).toBe(
      "/universities/rushford-business-school/",
    );

    rerender(<Header currentPath="/universities/" universitySlug="unknown-university" />);
    const fallbackLogos = screen.getAllByAltText("CollegeAll home");
    expect(fallbackLogos).toHaveLength(1);
    expect(fallbackLogos[0]?.closest("a")?.getAttribute("href")).toBe("/");

    expect(extractUniversitySlugFromPath("/universities/amrita-university/")).toBe(
      "amrita-university",
    );
    expect(extractUniversitySlugFromPath("/universities/liba/online-pgdm/")).toBeNull();
    expect(extractUniversitySlugFromPath("/courses/")).toBeNull();
  });
});

describe("Footer", () => {
  it("renders the mega footer groups, contact links, and accordion controls without newsletter", async () => {
    const user = userEvent.setup();
    render(<Footer />);

    for (const groupName of ["Online MBA", "Universities", "Programmes", "Explore CollegeAll"]) {
      expect(screen.getByRole("navigation", { name: groupName })).toBeDefined();
    }

    expect(screen.queryByRole("textbox", { name: "Email address" })).toBeNull();
    expect(screen.getByRole("link", { name: /\+91 82205 88088/i }).getAttribute("href")).toBe(
      "tel:+918220588088",
    );
    expect(screen.getByRole("link", { name: /info@collegeall\.com/i }).getAttribute("href")).toBe(
      "mailto:info@collegeall.com",
    );

    const onlineMbaToggle = screen.getByRole("button", { name: "Online MBA" });
    const universitiesToggle = screen.getByRole("button", { name: "Universities" });
    const specialisationsToggle = screen.getByRole("button", { name: "Specialisations" });
    expect(onlineMbaToggle.getAttribute("aria-expanded")).toBe("true");
    expect(universitiesToggle.getAttribute("aria-expanded")).toBe("false");
    expect(specialisationsToggle.getAttribute("aria-expanded")).toBe("true");

    // Footer accordion sections toggle independently so users can compare groups.
    await user.click(universitiesToggle);
    expect(universitiesToggle.getAttribute("aria-expanded")).toBe("true");
    expect(onlineMbaToggle.getAttribute("aria-expanded")).toBe("true");

    // Keyboard activation collapses and re-expands individual sections.
    onlineMbaToggle.focus();
    await user.keyboard("{Enter}");
    expect(onlineMbaToggle.getAttribute("aria-expanded")).toBe("false");
    await user.keyboard(" ");
    expect(onlineMbaToggle.getAttribute("aria-expanded")).toBe("true");

    for (const label of ["Facebook", "YouTube", "LinkedIn", "Instagram"]) {
      const links = screen.getAllByRole("link", {
        name: `CollegeAll on ${label} (opens in a new tab)`,
      });
      expect(links.length).toBeGreaterThanOrEqual(1);
    }
  });
});
