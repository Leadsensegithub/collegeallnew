// @vitest-environment jsdom
import { fireEvent, render, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { getCourseBundleBySlugs } from "../data/catalog";
import { buildSuggestedCourses, resolveProgrammeCategory } from "../data/suggested-courses";
import { CourseDetailView } from "./course-detail-view";
import { CourseSuggestedCarousel } from "./course-suggested-carousel";

describe("CourseDetailView layout and data", () => {
  it("renders dynamic data for Hindustan Online MBA", () => {
    const bundle = getCourseBundleBySlugs("hindustan-university", "online-mba");
    expect(bundle).toBeDefined();

    const { container } = render(<CourseDetailView bundle={bundle!} />);
    const body = container.querySelector(".cb-root") as HTMLElement;
    expect(body).not.toBeNull();
    const scoped = within(body);
    const mainCol = body.querySelector(".cb-main-col") as HTMLElement;
    const mainScoped = within(mainCol);

    expect(
      mainScoped.queryByRole("heading", {
        level: 2,
        name: "Programme Overview",
      }),
    ).toBeNull();
    expect(mainCol.querySelector(".cb-overview-facts")).toBeNull();
    expect(
      mainScoped.getByText(/UGC-entitled Online MBA .* from Hindustan Institute of Technology/i),
    ).toBeDefined();
    expect(
      mainScoped.getByRole("heading", {
        level: 2,
        name: "Why Choose This Programme?",
      }),
    ).toBeDefined();
    const hindustanFeesTrigger = scoped.getByRole("button", { name: "Fees & Tuition" });
    fireEvent.click(hindustanFeesTrigger);
    const hindustanFeesPanel = body.querySelector(".cb-fee-panel") as HTMLElement;
    expect(within(hindustanFeesPanel).getByText("Total Tuition Fee")).toBeDefined();
    expect(hindustanFeesPanel.querySelector(".cb-fee-doc-price.is-strikethrough")?.textContent).toBe(
      "₹1,32,000",
    );
    expect(within(hindustanFeesPanel).getByText("Scholarship Available")).toBeDefined();
    expect(within(hindustanFeesPanel).queryByText("Year 1")).toBeNull();
    expect(within(hindustanFeesPanel).queryByText("Year 2")).toBeNull();
    expect(within(hindustanFeesPanel).queryByText(/Registration Fee/i)).toBeNull();

    const navTabLabels = Array.from(body.querySelectorAll(".cb-tab-link")).map((el) =>
      el.textContent?.trim(),
    );
    expect(navTabLabels).toEqual([
      "Overview",
      "Specializations",
      "Eligibility",
      "Admission",
      "Fees",
      "FAQs",
    ]);
    expect(scoped.getByRole("heading", { level: 2, name: "Specializations" })).toBeDefined();
    expect(scoped.getByText("Finance")).toBeDefined();
    expect(scoped.getByRole("heading", { level: 2, name: "Eligibility" })).toBeDefined();
    expect(scoped.queryByRole("heading", { level: 2, name: "Curriculum" })).toBeNull();
    expect(scoped.queryByRole("link", { name: "Curriculum" })).toBeNull();
    const admissionHeading = scoped.getByRole("heading", { level: 2, name: "Admission Process" });
    expect(admissionHeading).toBeDefined();
    const admissionSection = admissionHeading.closest("section")!;
    expect(within(admissionSection).getByText("1")).toBeDefined();
    expect(within(admissionSection).getByText("4")).toBeDefined();
    expect(admissionSection.querySelector(".cb-adm-intro")).toBeNull();
    expect(admissionSection.querySelector(".cb-adm-step-desc")).toBeNull();
  }, 15_000);

  it("omits Specializations when course has none and renders curriculum terms when present", () => {
    const libaPgdm = getCourseBundleBySlugs("liba", "online-pgdm");
    expect(libaPgdm).toBeDefined();

    const { container: pgdmContainer } = render(<CourseDetailView bundle={libaPgdm!} />);
    const pgdmBody = pgdmContainer.querySelector(".cb-root") as HTMLElement;
    expect(within(pgdmBody).queryByText("₹1,32,000")).toBeNull();
    expect(within(pgdmBody).getByText("₹3,50,000")).toBeDefined();
    expect(within(pgdmBody).getByRole("heading", { level: 2, name: "Curriculum" })).toBeDefined();

    const libaHrm = getCourseBundleBySlugs("liba", "executive-diploma-human-resource-management");
    expect(libaHrm).toBeDefined();

    const { container: hrmContainer } = render(<CourseDetailView bundle={libaHrm!} />);
    const hrmBody = hrmContainer.querySelector(".cb-root") as HTMLElement;
    expect(
      within(hrmBody).queryByRole("heading", { level: 2, name: "Specializations" }),
    ).toBeNull();
    expect(within(hrmBody).queryByRole("link", { name: "Specializations" })).toBeNull();
  }, 15_000);

  it("renders Golden Gate University Online DBA benefits, specializations, audience cards, fees, and Programme Details sidebar", () => {
    const ggu = getCourseBundleBySlugs("golden-gate-university", "online-dba");
    expect(ggu).toBeDefined();

    const { container } = render(<CourseDetailView bundle={ggu!} />);
    const hero = container.querySelector(".cdh-hero") as HTMLElement;
    expect(within(hero).getByRole("heading", { level: 1 }).textContent).toContain("Online DBA");

    const body = container.querySelector(".cb-root") as HTMLElement;
    const scoped = within(body);

    // Why Choose 4 items
    expect(scoped.getByRole("heading", { level: 3, name: "Online with Immersion" })).toBeDefined();
    expect(scoped.getByRole("heading", { level: 3, name: "Research-Driven" })).toBeDefined();
    expect(scoped.getByRole("heading", { level: 3, name: "27 Months" })).toBeDefined();
    expect(scoped.getByRole("heading", { level: 3, name: "Globally Recognised" })).toBeDefined();

    // 4 interactive specializations
    for (const spec of ["Business Analytics", "Finance", "Leadership & Strategy", "Marketing"]) {
      expect(
        scoped.getByRole("button", { name: `Explore or apply for ${spec} specialization` }),
      ).toBeDefined();
    }

    // Who should pursue doctoral studies?
    expect(
      scoped.getByRole("heading", { level: 2, name: "Who should pursue doctoral studies?" }),
    ).toBeDefined();
    expect(scoped.getByRole("heading", { level: 3, name: "For Unstoppable Leaders" })).toBeDefined();
    expect(scoped.getByRole("heading", { level: 3, name: "For Managerial Mentors" })).toBeDefined();
    expect(scoped.getByRole("heading", { level: 3, name: "For Independent Veterans" })).toBeDefined();

    // Earn a Prestigious DBA Degree from GGU
    expect(
      scoped.getByRole("heading", { level: 2, name: /Earn a Prestigious DBA Degree from GGU/i }),
    ).toBeDefined();
    expect(
      scoped.getByRole("heading", { level: 3, name: "Same Doctorate as On Campus" }),
    ).toBeDefined();
    expect(
      scoped.getByRole("heading", { level: 3, name: "Nationally Accredited US Degree" }),
    ).toBeDefined();
    expect(
      scoped.getByRole("heading", { level: 3, name: "Shorter Time to Completion" }),
    ).toBeDefined();
    expect(scoped.getByAltText(/Sample Golden Gate University degree certificate/i)).toBeDefined();

    // Verify interactive specialization link/trigger and Apply Now + Scholarship CTA link href
    const sideCol = container.querySelector(".cb-side-col") as HTMLElement;
    const side = within(sideCol);
    expect(side.getByRole("heading", { level: 3, name: "Programme Details" })).toBeDefined();
    expect(side.getByText("27 Months")).toBeDefined();
    expect(side.getByText("Online with Immersion")).toBeDefined();
    expect(side.getByText("WASC")).toBeDefined();
    expect(side.getByText("Doctorate")).toBeDefined();
    expect(side.getByText("US")).toBeDefined();
    expect(side.getByRole("button", { name: /Apply Now/i })).toBeDefined();
    expect(side.queryByRole("button", { name: /Talk to a Counsellor/i })).toBeNull();
    const schLink = side.getByTestId("scholarship-eligibility-cta");
    expect(schLink.getAttribute("href")).toBe(
      "/scholarships/apply/?university=golden-gate-university&program=online-dba",
    );

    // Total Tuition Fee & Scholarship Banner (expand Fees & Tuition and verify no track/reg/scholarship amounts)
    const gguFeesTrigger = scoped.getByRole("button", { name: "Fees & Tuition" });
    fireEvent.click(gguFeesTrigger);
    const gguFeesRegion = body.querySelector(".cb-fee-panel") as HTMLElement;
    const gguFeesScoped = within(gguFeesRegion);
    expect(gguFeesScoped.getByText("Total Tuition Fee")).toBeDefined();
    expect(gguFeesRegion.querySelector(".cb-fee-doc-price.is-strikethrough")?.textContent).toBe(
      "₹10,65,000 – ₹14,00,000",
    );
    expect(gguFeesScoped.getByText("Scholarship Available")).toBeDefined();
    expect(
      gguFeesScoped.getByRole("link", { name: /Check Scholarship Eligibility/i }),
    ).toBeDefined();
    expect(gguFeesScoped.queryByText(/Upto ₹/i)).toBeNull();
    expect(gguFeesScoped.queryByText(/44,999/)).toBeNull();
  }, 15_000);

  it("renders other Doctorate DBA programmes without leaking hidden or unlabeled fields", () => {
    const esgci = getCourseBundleBySlugs("esgci", "online-dba");
    expect(esgci).toBeDefined();
    const { container: esgciContainer } = render(<CourseDetailView bundle={esgci!} />);
    const esgciBody = esgciContainer.querySelector(".cb-root") as HTMLElement;
    const esgciScoped = within(esgciBody);
    const esgciMainCol = esgciBody.querySelector(".cb-main-col") as HTMLElement;
    const esgciMainScoped = within(esgciMainCol);
    const esgciIntroHeading = esgciMainScoped.getByRole("heading", {
      level: 2,
      name: "Doctorate of Business Administration from ESGCI, Paris",
    });
    expect(esgciIntroHeading).toBeDefined();
    expect(esgciIntroHeading.querySelector(".cb-intro-highlight")?.textContent).toBe(
      "Doctorate of Business Administration",
    );
    expect(
      esgciMainScoped.queryByRole("heading", {
        level: 2,
        name: "Programme Overview",
      }),
    ).toBeNull();
    expect(esgciMainCol.querySelector(".cb-overview-facts")).toBeNull();

    const esgciWhyHeading = esgciMainScoped.getByRole("heading", {
      level: 2,
      name: "Why Choose This Programme?",
    });
    expect(
      Boolean(
        esgciIntroHeading.closest("section")!.compareDocumentPosition(esgciWhyHeading.closest("section")!) &
          Node.DOCUMENT_POSITION_FOLLOWING,
      ),
    ).toBe(true);

    const esgciSideCol = esgciBody.querySelector(".cb-side-col") as HTMLElement;
    const esgciSideScoped = within(esgciSideCol);
    expect(esgciSideScoped.getByText("3 Years")).toBeDefined();
    expect(esgciSideScoped.getByText("Online with Immersion")).toBeDefined();
    expect(esgciSideScoped.getByText("French Ministry of Higher Education")).toBeDefined();
    expect(esgciSideScoped.getByText("Doctorate")).toBeDefined();
    expect(esgciSideScoped.getByText("France")).toBeDefined();

    const esgciReadMore = esgciScoped.getByRole("button", { name: "Read More" });
    expect(esgciReadMore.getAttribute("aria-expanded")).toBe("false");
    const esgciDescPanel = esgciBody.querySelector(
      `#${esgciReadMore.getAttribute("aria-controls")}`,
    ) as HTMLElement;
    expect(esgciDescPanel.className).not.toContain("is-expanded");
    fireEvent.click(esgciReadMore);
    const esgciReadLess = esgciScoped.getByRole("button", { name: "Read Less" });
    expect(esgciReadLess.getAttribute("aria-expanded")).toBe("true");
    expect(esgciDescPanel.className).toContain("is-expanded");
    expect(
      esgciScoped.getByText(
        "Take your leadership ambitions further with fresh strategic perspectives, advanced business insights and the confidence to shape organisational change. Pursue doctoral studies while continuing your career, with the opportunity to experience a five-day academic immersion in Paris.",
      ),
    ).toBeDefined();
    fireEvent.click(esgciReadLess);
    expect(esgciScoped.getByRole("button", { name: "Read More" }).getAttribute("aria-expanded")).toBe(
      "false",
    );

    const esgciFeesTrigger = esgciScoped.getByRole("button", { name: "Fees & Tuition" });
    fireEvent.click(esgciFeesTrigger);
    const esgciFeesPanel = esgciBody.querySelector(".cb-fee-panel") as HTMLElement;
    expect(within(esgciFeesPanel).getByText("Total Tuition Fee")).toBeDefined();
    expect(esgciFeesPanel.querySelector(".cb-fee-doc-price.is-strikethrough")?.textContent).toBe(
      "₹7,15,000",
    );
    expect(within(esgciFeesPanel).queryByText("₹9,00,000")).toBeNull();
    expect(within(esgciFeesPanel).queryByText("₹6,85,000")).toBeNull();
    expect(within(esgciFeesPanel).queryByText("₹35,000")).toBeNull();
    expect(within(esgciFeesPanel).queryByText(/Upto ₹/i)).toBeNull();
    expect(within(esgciFeesPanel).getByText("Scholarship Available")).toBeDefined();
    expect(
      within(esgciFeesPanel).getByRole("link", { name: /Check Scholarship Eligibility/i }),
    ).toBeDefined();
    expect(within(esgciBody).getAllByText("France").length).toBeGreaterThanOrEqual(1);
    expect(within(esgciBody).getByText("Leadership & AI Strategy")).toBeDefined();
    expect(
      within(esgciBody).queryByRole("heading", {
        level: 2,
        name: "Who should pursue doctoral studies?",
      }),
    ).toBeNull();

    const esgciCertHeading = esgciMainScoped.getByRole("heading", {
      level: 2,
      name: /Earn a Prestigious DBA Degree from ESGCI, Paris/i,
    });
    expect(esgciCertHeading).toBeDefined();
    expect(esgciCertHeading.querySelector(".cb-degree-title-highlight")?.textContent).toBe(
      "DBA Degree",
    );
    const esgciCertSection = esgciCertHeading.closest("section")!;
    expect(
      within(esgciCertSection).getByRole("heading", {
        level: 3,
        name: "Same Doctorate as On-Campus",
      }),
    ).toBeDefined();
    expect(
      within(esgciCertSection).getByRole("heading", {
        level: 3,
        name: "Degree from a Nationally Accredited European School",
      }),
    ).toBeDefined();
    expect(
      within(esgciCertSection).getByRole("heading", {
        level: 3,
        name: "Shorter Time to Completion",
      }),
    ).toBeDefined();
    const esgciCertImg = within(esgciCertSection).getByAltText(
      /Sample ESGCI Paris Doctorate of Business Administration certificate/i,
    );
    expect(esgciCertImg.getAttribute("src")).toContain("ESGCI.webp");

    const esgciAfterHeading = esgciMainScoped.getByRole("heading", {
      level: 2,
      name: /What Happens After You Earn Your Doctorate\?/i,
    });
    expect(esgciAfterHeading).toBeDefined();
    expect(esgciAfterHeading.querySelector(".cb-degree-title-highlight")?.textContent).toBe(
      "Doctorate",
    );
    const esgciAfterSection = esgciAfterHeading.closest("section")!;
    expect(
      Boolean(
        esgciCertSection.compareDocumentPosition(esgciAfterSection) &
          Node.DOCUMENT_POSITION_FOLLOWING,
      ),
    ).toBe(true);
    for (const opportunity of [
      "Pitch your ideas to real VCs with chequebooks",
      "Release your Doctoral dissertation as a book",
      "Teach in UGC recognised colleges in your free time",
      "Prototype and pilot your ideas with no-code platforms",
      "Protect your ideas with solid IPs in 155 countries",
      "PwC Certification – Optional add-on offering",
    ]) {
      expect(within(esgciAfterSection).getByText(opportunity)).toBeDefined();
    }

    const sugHeading = within(esgciBody).getByRole("heading", {
      level: 2,
      name: "Explore More Doctorate Programmes",
    });
    expect(sugHeading).toBeDefined();
    const sugSection = sugHeading.closest("section")!;
    const sugLinks = Array.from(sugSection.querySelectorAll("a.cb-sug-card"));
    expect(sugLinks.length).toBeGreaterThanOrEqual(3);
    expect(sugLinks.every((a) => !a.getAttribute("href")?.includes("/esgci/"))).toBe(true);
    expect(
      sugLinks.every((a) => a.textContent?.includes("DOCTORATE") && a.textContent?.includes("DBA")),
    ).toBe(true);
    expect(sugLinks.every((a) => !a.className.includes("is-recommended"))).toBe(true);
    expect(within(sugSection).queryByText("Recommended")).toBeNull();
    expect(within(sugSection).getByRole("button", { name: "Previous programmes" })).toBeDefined();
    expect(within(sugSection).getByRole("button", { name: "Next programmes" })).toBeDefined();

    const lsmt = getCourseBundleBySlugs("london-school-of-management-and-technology", "online-dba");
    expect(lsmt).toBeDefined();
    const { container: lsmtContainer } = render(<CourseDetailView bundle={lsmt!} />);
    const lsmtBody = lsmtContainer.querySelector(".cb-root") as HTMLElement;
    const lsmtFeesPanel = lsmtBody.querySelector(".cb-fee-panel") as HTMLElement;
    expect(lsmtFeesPanel.querySelector(".cb-fee-doc-price.is-strikethrough")?.textContent).toBe(
      "₹6,00,000",
    );
    expect(within(lsmtFeesPanel).getByText("Scholarship Available")).toBeDefined();
    expect(within(lsmtFeesPanel).queryByText("₹25,000")).toBeNull();
    expect(within(lsmtFeesPanel).queryByText(/Upto ₹.*OFF/)).toBeNull();
    expect(within(lsmtFeesPanel).queryByText(/3,00,000/)).toBeNull();

    const rushford = getCourseBundleBySlugs("rushford-business-school", "online-dba");
    expect(rushford).toBeDefined();
    const { container: rushfordContainer } = render(<CourseDetailView bundle={rushford!} />);
    const rushfordBody = rushfordContainer.querySelector(".cb-root") as HTMLElement;
    const rushfordScoped = within(rushfordBody);
    expect(rushfordScoped.queryByText(/Country:/)).toBeNull();
    expect(
      rushfordScoped.getByRole("heading", {
        level: 2,
        name: "Doctor of Business Administration (DBA) from Rushford Business School",
      }),
    ).toBeDefined();
    expect(
      rushfordScoped.getByText(
        "Designed for professionals looking to elevate. It’s a Doctorate that focuses on building strong business fundamentals and leadership skills giving you a solid foundation before you begin your dissertation journey.",
      ),
    ).toBeDefined();
    const feesTrigger = rushfordScoped.getByRole("button", { name: "Fees & Tuition" });
    const rushfordSide = within(
      rushfordBody.querySelector('aside[aria-label="Programme details and actions"]') as HTMLElement,
    );
    expect(rushfordSide.getByText("Looking for a scholarship?")).toBeDefined();
    expect(feesTrigger.getAttribute("aria-expanded")).toBe("false");
    const feesRegion = rushfordBody.querySelector(`#${feesTrigger.getAttribute("aria-controls")}`) as HTMLElement;
    expect(feesRegion).not.toBeNull();
    expect(feesRegion.getAttribute("aria-hidden")).toBe("true");
    expect(feesTrigger.querySelector(".cb-fee-chevron")?.getAttribute("class")).not.toContain("is-open");

    fireEvent.click(feesTrigger);
    expect(feesTrigger.getAttribute("aria-expanded")).toBe("true");
    expect(rushfordSide.queryByText("Looking for a scholarship?")).toBeNull();
    expect(feesRegion.getAttribute("aria-hidden")).toBe("false");
    expect(feesTrigger.querySelector(".cb-fee-chevron")?.getAttribute("class")).toContain("is-open");
    const rushfordFeesScoped = within(feesRegion);
    expect(rushfordFeesScoped.getByText("Total Tuition Fee")).toBeDefined();
    expect(feesRegion.querySelector(".cb-fee-doc-price.is-strikethrough")?.textContent).toBe(
      "₹4,50,000",
    );
    expect(rushfordFeesScoped.queryByText("With Immersion Fee")).toBeNull();
    expect(rushfordFeesScoped.queryByText("Scholarship Fee")).toBeNull();
    expect(rushfordFeesScoped.queryByText("Registration Fee (paid separately)")).toBeNull();
    expect(rushfordFeesScoped.queryByText("₹6,50,000")).toBeNull();
    expect(rushfordFeesScoped.queryByText("₹3,50,000")).toBeNull();
    expect(rushfordFeesScoped.queryByText("₹25,000")).toBeNull();
    expect(rushfordFeesScoped.getByText("Scholarship Available")).toBeDefined();
    const rushfordSchBtn = rushfordFeesScoped.getByRole("link", {
      name: /Check Scholarship Eligibility/i,
    });
    expect(rushfordSchBtn.getAttribute("href")).toBe(
      "/scholarships/apply/?university=rushford-business-school&program=online-dba",
    );

    fireEvent.click(feesTrigger);
    expect(feesTrigger.getAttribute("aria-expanded")).toBe("false");
    expect(rushfordSide.getByText("Looking for a scholarship?")).toBeDefined();
    expect(feesRegion.getAttribute("aria-hidden")).toBe("true");
    expect(feesTrigger.querySelector(".cb-fee-chevron")?.getAttribute("class")).not.toContain("is-open");

    expect(rushfordScoped.getByRole("heading", { level: 2, name: "Fees & Tuition" })).toBeDefined();
    const accSection = rushfordScoped.getByRole("heading", {
      level: 2,
      name: "Accreditation & Recognition",
    }).closest("section")!;
    const feesSection = rushfordScoped.getByRole("heading", {
      level: 2,
      name: "Fees & Tuition",
    }).closest("section")!;
    expect(
      Boolean(accSection.compareDocumentPosition(feesSection) & Node.DOCUMENT_POSITION_FOLLOWING),
    ).toBe(true);
    for (const logoAlt of [
      /Swiss Quality Label for Further Education \(EduQua\) logo/i,
      /International Accreditation Council for Business Education \(IACBE\) logo/i,
      /AACSB International \(AACSB\) logo/i,
      /Accreditation Council for Business Schools and Programs \(ACBSP\) logo/i,
      /Business Graduates Association \(BGA\) logo/i,
      /UN Principles for Responsible Management Education \(PRME\) logo/i,
    ]) {
      expect(rushfordScoped.getByAltText(logoAlt)).toBeDefined();
    }
    expect(
      rushfordScoped.getByRole("heading", { level: 2, name: /Earn a DBA from Rushford Business School/i }),
    ).toBeDefined();
    expect(
      rushfordScoped.getByRole("heading", {
        level: 3,
        name: "Designed for Senior Professionals & Executives",
      }),
    ).toBeDefined();
    expect(
      rushfordScoped.getByRole("heading", { level: 3, name: "DBA from a Recognised B-school" }),
    ).toBeDefined();
    expect(
      rushfordScoped.getByRole("heading", { level: 3, name: "Certification from NSDC" }),
    ).toBeDefined();
    const rushCert = rushfordScoped.getByAltText(
      /Sample Rushford Business School DBA degree certificate/i,
    );
    expect(rushCert.getAttribute("src")).toContain("Rushford.webp");
    expect(
      rushfordScoped.getByRole("heading", {
        level: 2,
        name: /What Happens After You Earn Your Doctorate\?/i,
      }),
    ).toBeDefined();
    for (const itemText of [
      "Release your Doctoral dissertation as a book",
      "Teach in UGC recognised colleges in your free time",
      "Prototype and pilot your ideas with no-code platforms",
      "Protect your ideas with solid IPs in 155 countries",
      "Pitch your ideas to real VCs with chequebooks",
      "PwC Certification – Optional add-on offering",
    ]) {
      expect(rushfordScoped.getByText(itemText)).toBeDefined();
    }

    const edgewood = getCourseBundleBySlugs("edgewood-university", "online-dba");
    expect(edgewood).toBeDefined();
    const { container: edgewoodContainer } = render(<CourseDetailView bundle={edgewood!} />);
    const edgewoodBody = edgewoodContainer.querySelector(".cb-root") as HTMLElement;
    const edgewoodScoped = within(edgewoodBody);
    const edgewoodHeading = edgewoodScoped.getByRole("heading", {
      level: 2,
      name: "Doctor of Business Administration from Edgewood University",
    });
    expect(edgewoodHeading).toBeDefined();
    expect(edgewoodHeading.querySelector(".cb-intro-highlight")?.textContent).toBe(
      "Doctor of Business Administration",
    );
    expect(
      edgewoodScoped.getByText(
        "Designed for leaders with a clear business or industry problem in sight, this accelerated Doctorate program lets you dive straight into solutioning by developing a business plan as part of your thesis",
      ),
    ).toBeDefined();
    const edgewoodOverview = edgewoodHeading.closest("section")!;
    expect(edgewoodOverview.querySelector(".cb-overview-facts")).toBeNull();

    const journeyHeading = edgewoodScoped.getByRole("heading", {
      level: 2,
      name: "Your Journey Through the Edgewood Doctorate of Business Administration",
    });
    expect(journeyHeading).toBeDefined();
    expect(journeyHeading.querySelector(".cb-journey-title-highlight")?.textContent).toBe(
      "Edgewood",
    );
    const journeySection = journeyHeading.closest("section")!;
    const journeySteps = journeySection.querySelectorAll(".cb-journey-step");
    expect(journeySteps.length).toBe(4);
    expect(journeySteps[0]?.className).toContain("is-left");
    expect(journeySteps[1]?.className).toContain("is-right");
    expect(journeySteps[2]?.className).toContain("is-left");
    expect(journeySteps[3]?.className).toContain("is-right");
    for (const stageTitle of [
      /Develop Core Research Skills/,
      /Master Advanced Business-Focused Courses/,
      /Sharpen Your Expertise Through Specializations/,
      /Conduct Applied Doctoral Research/,
    ]) {
      expect(within(journeySection).getByRole("heading", { level: 3, name: stageTitle })).toBeDefined();
    }
    expect(
      within(journeySection).getByText("Choose from 2 industry-relevant specializations."),
    ).toBeDefined();

    const edgeCertHeading = edgewoodScoped.getByRole("heading", {
      level: 2,
      name: /Earn a Prestigious DBA Degree/i,
    });
    expect(edgeCertHeading).toBeDefined();
    expect(edgeCertHeading.querySelector(".cb-degree-title-highlight")?.textContent).toBe(
      "DBA Degree",
    );
    const edgeCertSection = edgeCertHeading.closest("section")!;
    expect(
      within(edgeCertSection).getByRole("heading", {
        level: 3,
        name: "Same Doctorate As On Campus",
      }),
    ).toBeDefined();
    expect(
      within(edgeCertSection).getByRole("heading", {
        level: 3,
        name: "Nationally Accredited US Degree",
      }),
    ).toBeDefined();
    expect(
      within(edgeCertSection).getByRole("heading", {
        level: 3,
        name: "NSDC Certified & Recognised in India",
      }),
    ).toBeDefined();
    const edgeCertImg = within(edgeCertSection).getByAltText(
      /Sample Edgewood University Doctorate of Business Administration certificate/i,
    );
    expect(edgeCertImg.getAttribute("src")).toContain("DBA_Edgewood");
    expect(
      Boolean(
        journeySection.compareDocumentPosition(edgeCertSection) &
          Node.DOCUMENT_POSITION_FOLLOWING,
      ),
    ).toBe(true);

    const outcomesHeading = edgewoodScoped.getByRole("heading", {
      level: 2,
      name: "What are the Career Outcomes of Doctorate of Business Administration?",
    });
    expect(
      Boolean(
        edgeCertSection.compareDocumentPosition(outcomesHeading.closest("section")!) &
          Node.DOCUMENT_POSITION_FOLLOWING,
      ),
    ).toBe(true);
    expect(outcomesHeading).toBeDefined();
    expect(outcomesHeading.querySelector(".cb-outcomes-highlight")?.textContent).toBe(
      "What are the Career Outcomes",
    );
    const readMoreBtn = edgewoodScoped.getByRole("button", { name: "Read More" });
    expect(readMoreBtn.getAttribute("aria-expanded")).toBe("false");
    const outcomesPanel = edgewoodBody.querySelector(
      `#${readMoreBtn.getAttribute("aria-controls")}`,
    ) as HTMLElement;
    expect(outcomesPanel).not.toBeNull();
    expect(outcomesPanel.className).not.toContain("is-expanded");

    fireEvent.click(readMoreBtn);
    const readLessBtn = edgewoodScoped.getByRole("button", { name: "Read Less" });
    expect(readLessBtn.getAttribute("aria-expanded")).toBe("true");
    expect(outcomesPanel.className).toContain("is-expanded");
    expect(
      edgewoodScoped.getByText(
        "A Doctorate of Business Administration (DBA) provides you with advanced leadership, research, and analytical skills, preparing you for impactful roles in academia, consulting, and executive management. This degree opens doors to high-paying and influential positions across industries and geographies.",
      ),
    ).toBeDefined();
    expect(
      edgewoodScoped.getByText(
        "Top Career Opportunities and Salary in India After Completing the Edgewood University DBA",
      ),
    ).toBeDefined();
    expect(edgewoodScoped.getByText("Chief Executive Officer (CEO):")).toBeDefined();
    expect(edgewoodScoped.getByText("INR 29 lakhs per annum")).toBeDefined();
    expect(edgewoodScoped.getByText("Management Consultant:")).toBeDefined();
    expect(edgewoodScoped.getByText("INR 22 lakhs per annum")).toBeDefined();
    expect(edgewoodScoped.getByText("Business Research Analyst:")).toBeDefined();
    expect(edgewoodScoped.getByText("INR 9 lakhs per annum")).toBeDefined();
    expect(edgewoodScoped.getByText("Strategic Business Advisor:")).toBeDefined();
    expect(edgewoodScoped.getByText("INR 25 lakhs per annum")).toBeDefined();

    fireEvent.click(readLessBtn);
    expect(edgewoodScoped.getByRole("button", { name: "Read More" }).getAttribute("aria-expanded")).toBe(
      "false",
    );
    expect(outcomesPanel.className).not.toContain("is-expanded");
  }, 15_000);

  it("strictly matches degree level and programme category in Suggested Courses", () => {
    const dbaBundle = getCourseBundleBySlugs("esgci", "online-dba")!;
    const dbaItems = buildSuggestedCourses(dbaBundle);
    expect(dbaItems.length).toBeGreaterThanOrEqual(3);
    expect(
      dbaItems.every(
        (item) =>
          item.level === "DOCTORATE" &&
          !item.href.includes("/esgci/") &&
          /dba|doctor of business administration/i.test(item.title),
      ),
    ).toBe(true);

    const mbaBundle = getCourseBundleBySlugs("hindustan-university", "online-mba")!;
    const mbaItems = buildSuggestedCourses(mbaBundle);
    expect(mbaItems.length).toBeGreaterThanOrEqual(2);
    expect(
      mbaItems.every(
        (item) =>
          item.level === "PG" &&
          !item.href.includes("/hindustan-university/") &&
          /mba|master of business administration/i.test(item.title),
      ),
    ).toBe(true);

    const pgdmBundle = getCourseBundleBySlugs("liba", "online-pgdm")!;
    const pgdmItems = buildSuggestedCourses(pgdmBundle);
    expect(pgdmItems.length).toBeGreaterThanOrEqual(1);
    expect(
      pgdmItems.every(
        (item) => item.level === "PG" && /pgdm/i.test(item.title),
      ),
    ).toBe(true);

    // PhD page with no matching PhD courses returns [] instead of DBA/MBA and renders empty state
    const phdBundle = {
      ...dbaBundle,
      program: {
        ...dbaBundle.program,
        id: "test-phd",
        slug: "online-phd",
        name: "Online PhD — Doctor of Philosophy",
        shortCode: "Online PhD",
        degreeType: "Doctor of Philosophy",
        level: "Doctorate" as const,
      },
    };
    expect(resolveProgrammeCategory(phdBundle.program)).toBe("phd");
    const phdItems = buildSuggestedCourses(phdBundle);
    expect(phdItems).toEqual([]);

    const { container } = render(
      <CourseSuggestedCarousel
        heading="Explore More Doctorate Programmes"
        subtitle="Discover similar programmes from other universities on CollegeAll."
        items={phdItems}
      />,
    );
    expect(container.querySelectorAll("a.cb-sug-card").length).toBe(0);
    expect(within(container).getByRole("link", { name: /Explore All Courses/i })).toBeDefined();
  });

  it("renders Paris School of Business Online DBA overview and About Programme section without duplicating overview metadata", () => {
    const psbBundle = getCourseBundleBySlugs("paris-school-of-business", "online-dba")!;
    const { container: psbBody } = render(<CourseDetailView bundle={psbBundle} />);
    const psbMainCol = psbBody.querySelector(".cb-main-col") as HTMLElement;
    const psbMainScoped = within(psbMainCol);

    const overviewHeading = psbMainScoped.getByRole("heading", {
      level: 2,
      name: /Global Doctorate of Business Administration from Paris School of Business with Certification from IIM Lucknow/i,
    });
    expect(overviewHeading).toBeDefined();
    expect(
      psbMainScoped.getByText(
        "A doctorate from Triple Crown accredited Paris School of Business, built on 9 months of research foundations with IIM Lucknow. Complete your 36-month doctoral journey alongside your career.",
      ),
    ).toBeDefined();

    // Generic fallback "Why Choose This Programme?" cards are omitted so metadata isn't duplicated
    expect(
      psbMainScoped.queryByRole("heading", { level: 2, name: "Why Choose This Programme?" }),
    ).toBeNull();

    const aboutHeading = psbMainScoped.getByRole("heading", {
      level: 2,
      name: /About the Global DBA from PSB with Certification from IIM Lucknow/i,
    });
    expect(aboutHeading).toBeDefined();
    const aboutSection = aboutHeading.closest("section")!;
    const aboutScoped = within(aboutSection);

    expect(aboutScoped.getByText("36 Months")).toBeDefined();
    expect(aboutScoped.getByText("Total duration")).toBeDefined();
    expect(aboutScoped.getByText("126 Hours")).toBeDefined();
    expect(aboutScoped.getByText("IIM Lucknow faculty-led learning")).toBeDefined();
    expect(aboutScoped.getByText("4 Milestones")).toBeDefined();
    expect(aboutScoped.getByText("To your defended thesis")).toBeDefined();

    for (const featureTitle of [
      "Dual Credentials:",
      "IIM Lucknow Campus Immersion:",
      "Optional Paris Immersion:",
      "AI Built Into Research:",
      "Dual Alumni Status:",
    ]) {
      expect(aboutScoped.getByText(featureTitle)).toBeDefined();
    }
    expect(
      aboutScoped.getByText(/PSB Alumni \(included in the base fee\)/i),
    ).toBeDefined();

    const campusImg = aboutScoped.getByAltText("Paris School of Business campus");
    expect(campusImg.getAttribute("src")).toContain("psb-campus.webp");

    const psbJourneyHeading = psbMainScoped.getByRole("heading", {
      level: 2,
      name: "Your Learning Journey and Key Deliverables at Each Stage",
    });
    expect(psbJourneyHeading).toBeDefined();
    expect(psbJourneyHeading.querySelector(".cb-journey-title-highlight")?.textContent).toBe(
      "Learning Journey and Key Deliverables",
    );
    const psbJourneySection = psbJourneyHeading.closest("section")!;
    const psbSpecSection = psbMainScoped
      .getByRole("heading", { level: 2, name: "Specializations" })
      .closest("section")!;
    expect(
      Boolean(
        aboutSection.compareDocumentPosition(psbJourneySection) &
          Node.DOCUMENT_POSITION_FOLLOWING,
      ),
    ).toBe(true);
    expect(
      Boolean(
        psbJourneySection.compareDocumentPosition(psbSpecSection) &
          Node.DOCUMENT_POSITION_FOLLOWING,
      ),
    ).toBe(true);

    const psbSteps = psbJourneySection.querySelectorAll(".cb-journey-step");
    expect(psbSteps.length).toBe(5);
    expect(psbSteps[0]?.className).toContain("is-left");
    expect(psbSteps[1]?.className).toContain("is-right");
    expect(psbSteps[2]?.className).toContain("is-left");
    expect(psbSteps[3]?.className).toContain("is-right");
    expect(psbSteps[4]?.className).toContain("is-left");
    for (const stageTitle of [
      /Research Foundations/,
      /Topic Confirmation & Positioning/,
      /Research Proposal Development/,
      /Data Collection & Advanced Analysis/,
      /Dissertation, Submission & Viva Voce/,
    ]) {
      expect(within(psbJourneySection).getByRole("heading", { level: 3, name: stageTitle })).toBeDefined();
    }
    expect(within(psbJourneySection).getByText("Concept paper")).toBeDefined();
    expect(within(psbJourneySection).getByText("Literature gap brief")).toBeDefined();
    expect(
      within(psbJourneySection).getByText(/Original dissertation defended at PSB/i),
    ).toBeDefined();

    // Verify other courses remain unaffected (ESGCI has no About Programme section)
    const esgciBundle = getCourseBundleBySlugs("esgci", "online-dba")!;
    const { container: esgciBody } = render(<CourseDetailView bundle={esgciBundle} />);
    expect(
      within(esgciBody).queryByRole("heading", {
        level: 2,
        name: /About the Global DBA from PSB/i,
      }),
    ).toBeNull();
  });

  it("renders LSMT Online DBA profile sections, curriculum modules, accreditations, certificate, and preserved fee structure", () => {
    const lsmtBundle = getCourseBundleBySlugs(
      "london-school-of-management-and-technology",
      "online-dba",
    )!;
    expect(lsmtBundle).toBeDefined();

    const { container } = render(<CourseDetailView bundle={lsmtBundle} />);
    const mainCol = container.querySelector(".cb-main-col") as HTMLElement;
    const mainScoped = within(mainCol);

    // 1) Overview intro & highlights
    expect(
      mainScoped.getByRole("heading", {
        level: 2,
        name: /Become a Global Business Leader with our Online DBA programme/i,
      }),
    ).toBeDefined();
    for (const pill of ["3 Years", "100% Online", "8 Modules", "7 Taught Modules + Dissertation"]) {
      expect(mainScoped.getByText(pill)).toBeDefined();
    }

    // 2) Why Choose This Programme (6 cards)
    const whySection = mainScoped
      .getByRole("heading", { level: 2, name: "Why Choose This Programme?" })
      .closest("section")!;
    expect(whySection.querySelectorAll(".cb-why-card").length).toBe(6);
    for (const whyTitle of [
      "Flexible Online Learning",
      "Applied Business Research",
      "Global Business Perspective",
      "Experienced Academic Guidance",
      "Strategic Leadership Development",
      "International Professional Network",
    ]) {
      expect(within(whySection).getByText(whyTitle)).toBeDefined();
    }

    // 3) Who Should Pursue This DBA (6 cards)
    const audienceSection = mainScoped
      .getByRole("heading", { level: 2, name: "Who Should Pursue This DBA?" })
      .closest("section")!;
    expect(audienceSection.querySelectorAll(".cb-aud-card").length).toBe(6);
    for (const role of [
      "Senior Executives and Managers",
      "Aspiring Consultants",
      "Entrepreneurs and Business Owners",
      "Academics and Researchers",
      "Mid-Career Professionals",
      "Corporate Innovators",
    ]) {
      expect(within(audienceSection).getByText(role)).toBeDefined();
    }

    // 4) Learning Journey + Curriculum accordions with module codes
    const journeySection = mainScoped
      .getByRole("heading", { level: 2, name: /Curriculum & Doctoral Learning Journey/i })
      .closest("section")!;
    expect(within(journeySection).getByText("M720: Strategic Financial Management")).toBeDefined();
    expect(within(journeySection).getByText("M806: Research and Dissertation")).toBeDefined();

    const curriculumSection = mainScoped
      .getByRole("heading", { level: 2, name: "Curriculum" })
      .closest("section")!;
    expect(
      within(curriculumSection).getByRole("button", { name: /Year 1 — Strategic & Research Foundations/i }),
    ).toBeDefined();
    expect(
      within(curriculumSection).getByRole("button", { name: /Years 2–3 — Research Design & Dissertation/i }),
    ).toBeDefined();
    expect(within(curriculumSection).getByText(/M734: Entrepreneurship and Innovation/i)).toBeDefined();

    // 5) Career Outcomes
    const careerSection = mainScoped
      .getByRole("heading", { level: 2, name: /Explore Career Outcomes After Your DBA/i })
      .closest("section")!;
    for (const outcome of [
      "Executive Leadership",
      "Academic and Research Positions",
      "Business Consulting",
      "Entrepreneurship",
      "Corporate Training and Development",
      "Board and Advisory Roles",
    ]) {
      expect(within(careerSection).getByText(outcome)).toBeDefined();
    }

    // 6) Accreditation (ACBSP with logo, QAHE, MFHEA)
    const accSection = mainScoped
      .getByRole("heading", { level: 2, name: "Accreditation & Recognition" })
      .closest("section")!;
    expect(within(accSection).getByText("ACBSP")).toBeDefined();
    expect(within(accSection).getAllByText("QAHE").length).toBeGreaterThanOrEqual(1);
    expect(within(accSection).getAllByText("MFHEA").length).toBeGreaterThanOrEqual(1);
    expect(
      within(accSection)
        .getByAltText(/Accreditation Council for Business Schools and Programs \(ACBSP\) logo/i)
        .getAttribute("src"),
    ).toContain("acbsp.png");

    // 7) Certificate section using existing london_school_certificate.webp
    const certSection = mainScoped
      .getByRole("heading", { level: 2, name: /Earn a Prestigious DBA Degree from LSMT/i })
      .closest("section")!;
    expect(
      within(certSection)
        .getByAltText(/Sample London School of Management and Technology Doctorate/i)
        .getAttribute("src"),
    ).toContain("london_school_certificate.webp");

    // 8) Fees & Tuition (shows strikethrough Total Tuition Fee ₹6,00,000 & Scholarship banner only)
    const lsmtFeesTrigger = mainScoped.getByRole("button", { name: "Fees & Tuition" });
    fireEvent.click(lsmtFeesTrigger);
    const lsmtFeesSec = mainCol.querySelector(".cb-fee-panel") as HTMLElement;
    expect(within(lsmtFeesSec).getByText("Total Tuition Fee")).toBeDefined();
    expect(lsmtFeesSec.querySelector(".cb-fee-doc-price.is-strikethrough")?.textContent).toBe(
      "₹6,00,000",
    );
    expect(within(lsmtFeesSec).getByText("Scholarship Available")).toBeDefined();
    expect(
      within(lsmtFeesSec).getByRole("link", { name: /Check Scholarship Eligibility/i }),
    ).toBeDefined();
    expect(within(lsmtFeesSec).queryByText("₹25,000")).toBeNull();
  });

  it("renders golden Scholarship UI across all Doctorate, MBA, MCA, PGDM, and UG programmes with Fees before FAQs", () => {
    for (const [uniSlug, progSlug, expectedTuition] of [
      ["golden-gate-university", "online-dba", "₹10,65,000 – ₹14,00,000"],
      ["edgewood-university", "online-dba", "₹9,50,000"],
      ["esgci", "online-dba", "₹7,15,000"],
      ["paris-school-of-business", "online-dba", "₹17,00,000"],
      ["rushford-business-school", "online-dba", "₹4,50,000"],
      ["london-school-of-management-and-technology", "online-dba", "₹6,00,000"],
      ["amrita-university", "online-mba", "₹1,78,000 – ₹2,60,000"],
      ["amrita-university", "online-mca", "₹1,91,000"],
      ["liba", "online-pgdm", "₹3,50,000"],
      ["bharathidasan-university", "bba-bachelor-of-business-administration", "₹90,800"],
    ] as const) {
      const bundle = getCourseBundleBySlugs(uniSlug, progSlug);
      expect(bundle).toBeDefined();

      const { container } = render(<CourseDetailView bundle={bundle!} />);
      const root = container.querySelector(".cb-root") as HTMLElement;
      const scoped = within(root);
      const trigger = scoped.getByRole("button", { name: "Fees & Tuition" });
      expect(trigger.getAttribute("aria-expanded")).toBe("false");

      const expectedOrder = [
        "Overview",
        "Specializations",
        "Accreditation",
        "Eligibility",
        "Curriculum",
        "Admission",
        "Fees",
        "FAQs",
      ];
      const renderedTabLabels = Array.from(root.querySelectorAll(".cb-tab-link")).map((el) =>
        el.textContent?.trim(),
      );
      const orderIndices = renderedTabLabels.map((label) => expectedOrder.indexOf(label ?? ""));
      expect(orderIndices.every((idx) => idx >= 0)).toBe(true);
      for (let i = 1; i < orderIndices.length; i++) {
        expect(orderIndices[i]!).toBeGreaterThan(orderIndices[i - 1]!);
      }

      const feesHeading = scoped.getByRole("heading", { level: 2, name: "Fees & Tuition" });
      const admissionHeading = scoped.queryByRole("heading", {
        level: 2,
        name: "Admission Process",
      });
      if (admissionHeading) {
        const admSection = admissionHeading.closest("section")!;
        expect(admSection.querySelector(".cb-adm-intro")).toBeNull();
        expect(admSection.querySelector(".cb-adm-step-desc")).toBeNull();
        expect(
          Boolean(admissionHeading.compareDocumentPosition(feesHeading) & Node.DOCUMENT_POSITION_FOLLOWING),
        ).toBe(true);
      }
      const faqHeading = scoped.queryByRole("heading", {
        level: 2,
        name: "Frequently asked questions",
      });
      if (faqHeading) {
        expect(
          Boolean(feesHeading.compareDocumentPosition(faqHeading) & Node.DOCUMENT_POSITION_FOLLOWING),
        ).toBe(true);
      }

      fireEvent.click(trigger);
      const panel = root.querySelector(".cb-fee-panel") as HTMLElement;
      expect(within(panel).getByText("Total Tuition Fee")).toBeDefined();
      expect(panel.querySelector(".cb-fee-doc-price.is-strikethrough")?.textContent).toBe(
        expectedTuition,
      );
      expect(within(panel).getByText("Scholarship Available")).toBeDefined();
      expect(within(panel).queryByText(/Registration Fee/i)).toBeNull();
      expect(within(panel).queryByText(/Scholarship Fee/i)).toBeNull();

      const ctaLink = within(panel).getByRole("link", {
        name: /Check Scholarship Eligibility/i,
      });
      fireEvent.click(ctaLink);
      expect(document.body.querySelector('[role="dialog"]')).not.toBeNull();
    }

    const lsmtBundle = getCourseBundleBySlugs(
      "london-school-of-management-and-technology",
      "online-dba",
    )!;
    for (const variantLevel of ["doctorate", "doctoral", "Doctorate"]) {
      const normalizedBundle = {
        ...lsmtBundle,
        program: {
          ...lsmtBundle.program,
          level: variantLevel as typeof lsmtBundle.program.level,
        },
      };
      const { container } = render(<CourseDetailView bundle={normalizedBundle} />);
      const root = container.querySelector(".cb-root") as HTMLElement;
      const side = within(
        root.querySelector('aside[aria-label="Programme details and actions"]') as HTMLElement,
      );
      expect(side.getByText("Doctorate")).toBeDefined();
      expect(root.querySelector(".cb-fee-doc-list")).not.toBeNull();
    }
  }, 15_000);
});
