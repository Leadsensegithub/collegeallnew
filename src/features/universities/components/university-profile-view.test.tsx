// @vitest-environment jsdom
import { fireEvent, render, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { getUniversityBundleBySlug } from "../data/catalog";
import { UniversityProfileView } from "./university-profile-view";

describe("UniversityProfileView programme filters & links", () => {
  it("renders LIBA 11 programmes with requested category/mode filters and clean course links", () => {
    const liba = getUniversityBundleBySlug("liba");
    expect(liba).toBeDefined();

    const { container } = render(<UniversityProfileView bundle={liba!} />);
    const coursesSection = container.querySelector("#courses");
    expect(coursesSection).not.toBeNull();
    const scoped = within(coursesSection as HTMLElement);

    expect(scoped.getByText("All Programmes (11)")).toBeDefined();
    const onlineBtn = scoped.getByText("Online (4)");
    const onCampusBtn = scoped.getByText("On-Campus (7)");
    expect(scoped.getByText("PGDM / PGP (4)")).toBeDefined();
    const edBtn = scoped.getByText("Executive Diploma (6)");

    const pgdmLink = scoped
      .getByText("Online Post Graduate Diploma in Management (PGDM)")
      .closest("a");
    expect(pgdmLink?.getAttribute("href")).toBe("/universities/liba/online-pgdm/");

    fireEvent.click(onlineBtn);
    expect(scoped.getByText(/Programs & Fee Catalog \(4\)/i)).toBeDefined();

    fireEvent.click(edBtn);
    expect(scoped.getByText(/Programs & Fee Catalog \(6\)/i)).toBeDefined();

    fireEvent.click(onCampusBtn);
    expect(scoped.getByText(/Programs & Fee Catalog \(7\)/i)).toBeDefined();
  }, 15_000);

  it("preserves UG/PG filter chips for universities without custom category splits", () => {
    const bdu = getUniversityBundleBySlug("bharathidasan-university");
    expect(bdu).toBeDefined();

    const { container } = render(<UniversityProfileView bundle={bdu!} />);
    const coursesSection = container.querySelector("#courses");
    expect(coursesSection).not.toBeNull();
    const scoped = within(coursesSection as HTMLElement);

    expect(scoped.getByText(/All Programmes/i)).toBeDefined();
    expect(scoped.getByText(/UG Courses/i)).toBeDefined();
    expect(scoped.getByText(/PG Courses/i)).toBeDefined();
    expect(scoped.getByText("₹90,800")).toBeDefined();
    expect(scoped.getByText("₹45,800")).toBeDefined();
    expect(scoped.getByText("₹91,000")).toBeDefined();
    expect(scoped.getAllByText("₹76,000").length).toBe(5);
    expect(scoped.getAllByText("Reg: ₹500").length).toBe(8);
  }, 15_000);

  it("omits fee summary table, additional charges, and scholarships across university profiles, deduplicates LIBA admission, and toggles FAQ accordion", () => {
    const liba = getUniversityBundleBySlug("liba");
    const bdu = getUniversityBundleBySlug("bharathidasan-university");
    const amrita = getUniversityBundleBySlug("amrita-university");
    const hindustan = getUniversityBundleBySlug("hindustan-university");
    expect(liba).toBeDefined();
    expect(bdu).toBeDefined();
    expect(amrita).toBeDefined();
    expect(hindustan).toBeDefined();

    const { container: libaContainer } = render(<UniversityProfileView bundle={liba!} />);
    const libaDesktop = libaContainer.querySelector(".m-desktop-only") as HTMLElement;
    expect(libaDesktop).not.toBeNull();
    const scopedLiba = within(libaDesktop);

    expect(scopedLiba.queryByText("Program Fee & Duration Summary Table")).toBeNull();
    expect(
      scopedLiba.queryByText("Application, Registration, Examination & Other Charges"),
    ).toBeNull();
    expect(scopedLiba.queryByText("Scholarships & Financial Support")).toBeNull();
    expect(scopedLiba.getAllByText("Admission Process")).toHaveLength(1);
    expect(scopedLiba.getByText(/Admission to LIBA Online PGDM, PGP programmes/i)).toBeDefined();
    expect(scopedLiba.queryByText(/LIBA's Full-Time PGDM selection combines/i)).toBeNull();

    const faqSection = libaDesktop.querySelector(
      '[aria-labelledby="university-faq-heading"]',
    ) as HTMLElement;
    expect(faqSection).not.toBeNull();
    const scopedFaq = within(faqSection);

    expect(scopedFaq.getByText("6 Verified Answers")).toBeDefined();
    const firstFaqBtn = scopedFaq
      .getByText("Is the LIBA Online PGDM AICTE approved and eligible for international pathways?")
      .closest("button");
    const secondFaqBtn = scopedFaq
      .getByText("Does ₹3,50,000 include GST and registration fee for Online PGDM?")
      .closest("button");
    expect(firstFaqBtn?.getAttribute("aria-expanded")).toBe("true");
    expect(secondFaqBtn?.getAttribute("aria-expanded")).toBe("false");

    fireEvent.click(secondFaqBtn!);
    expect(secondFaqBtn?.getAttribute("aria-expanded")).toBe("true");

    fireEvent.click(scopedFaq.getByRole("button", { name: "Expand all" }));
    expect(scopedFaq.getByRole("button", { name: "Collapse all" })).toBeDefined();

    const libaMobile = libaContainer.querySelector(".m-mobile-only") as HTMLElement;
    expect(within(libaMobile).queryByText("Fee & Duration Summary")).toBeNull();
    expect(within(libaMobile).queryByText("Registration & Other Charges")).toBeNull();

    for (const bundle of [bdu!, amrita!, hindustan!]) {
      const { container } = render(<UniversityProfileView bundle={bundle} />);
      const desktop = container.querySelector(".m-desktop-only") as HTMLElement;
      const scopedDesktop = within(desktop);
      expect(scopedDesktop.queryByText("Program Fee & Duration Summary Table")).toBeNull();
      expect(
        scopedDesktop.queryByText("Application, Registration, Examination & Other Charges"),
      ).toBeNull();
      expect(scopedDesktop.queryByText("Scholarships & Financial Support")).toBeNull();

      const mobile = container.querySelector(".m-mobile-only") as HTMLElement;
      expect(within(mobile).queryByText("Fee & Duration Summary")).toBeNull();
      expect(within(mobile).queryByText("Registration & Other Charges")).toBeNull();
      if (bundle.university.slug === "amrita-university") {
        const amritaContactGrid = mobile.querySelector(".m-contact-grid");
        expect(amritaContactGrid?.classList.contains("is-single")).toBe(true);
      }
    }
  }, 15_000);

  it("renders interactive LIBA Admission Process tabs, mobile accordion, and collapsed Documents required", () => {
    const liba = getUniversityBundleBySlug("liba");
    expect(liba).toBeDefined();

    const { container } = render(<UniversityProfileView bundle={liba!} />);
    const desktopAdmCard = container.querySelector(".m-desktop-only .liba-adm-card") as HTMLElement;
    expect(desktopAdmCard).not.toBeNull();
    const scopedCard = within(desktopAdmCard);

    expect(scopedCard.getByText("4 steps")).toBeDefined();
    expect(scopedCard.getByText("STEP 1 OF 4")).toBeDefined();

    const step1Tile =
      desktopAdmCard.querySelectorAll<HTMLButtonElement>("button[aria-pressed]")[0]!;
    const step2Tile =
      desktopAdmCard.querySelectorAll<HTMLButtonElement>("button[aria-pressed]")[1]!;
    expect(step1Tile.getAttribute("aria-pressed")).toBe("true");
    expect(step2Tile.getAttribute("aria-pressed")).toBe("false");

    fireEvent.click(step2Tile);
    expect(step1Tile.getAttribute("aria-pressed")).toBe("false");
    expect(step2Tile.getAttribute("aria-pressed")).toBe("true");
    expect(scopedCard.getByText("STEP 2 OF 4")).toBeDefined();
    expect(scopedCard.getAllByText("₹3,100").length).toBeGreaterThanOrEqual(1);
    expect(scopedCard.getAllByText("₹2,250").length).toBeGreaterThanOrEqual(1);
    expect(scopedCard.getAllByText("₹1,991").length).toBeGreaterThanOrEqual(1);
    expect(scopedCard.getAllByText("₹2,500").length).toBeGreaterThanOrEqual(1);

    const mobileAcc = desktopAdmCard.querySelector(".liba-adm-mobile-acc") as HTMLElement;
    const accButtons = mobileAcc.querySelectorAll<HTMLButtonElement>("button[aria-expanded]");
    expect(accButtons[0]?.getAttribute("aria-expanded")).toBe("false");
    expect(accButtons[1]?.getAttribute("aria-expanded")).toBe("true");
    fireEvent.click(accButtons[1]!);
    expect(accButtons[1]?.getAttribute("aria-expanded")).toBe("false");

    const docsToggle = scopedCard.getByRole("button", { name: /Documents required/i });
    expect(docsToggle.getAttribute("aria-expanded")).toBe("false");
    expect(
      scopedCard.queryByText("Bachelor's degree certificate & consolidated/semester mark sheets"),
    ).toBeNull();

    fireEvent.click(docsToggle);
    expect(docsToggle.getAttribute("aria-expanded")).toBe("true");
    expect(
      scopedCard.getByText("Bachelor's degree certificate & consolidated/semester mark sheets"),
    ).toBeDefined();
  }, 15_000);
});
