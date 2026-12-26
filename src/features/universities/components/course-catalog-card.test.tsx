// @vitest-environment jsdom
import { render, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { getUniversityBundleBySlug } from "../data/catalog";
import { CourseCatalogCard } from "./course-catalog-card";

describe("CourseCatalogCard category ribbon and muted campus image", () => {
  it("shows ED for all Executive Diploma programmes while keeping Post Graduate, Under Graduate, and Doctorate labels unchanged", () => {
    const liba = getUniversityBundleBySlug("liba")!;
    for (const program of liba.programs) {
      const { container, unmount } = render(
        <CourseCatalogCard
          universitySlug={liba.university.slug}
          universityName={liba.university.name}
          program={program}
          specializations={[]}
          programOptions={[]}
        />,
      );
      const card = container.querySelector("a")!;
      const scoped = within(card);

      if (
        program.programmeCategory === "Executive Diploma" ||
        /executive diploma/i.test(program.degreeType)
      ) {
        expect(scoped.getByText("ED")).toBeDefined();
        expect(scoped.queryByText("Post Graduate")).toBeNull();
      } else {
        expect(scoped.getByText("Post Graduate")).toBeDefined();
        expect(scoped.queryByText("ED")).toBeNull();
      }

      const bgImage = container.querySelector("img");
      expect(bgImage?.className).toContain("brightness-[0.86]");
      expect(bgImage?.className).toContain("saturate-[0.8]");

      unmount();
    }

    const bdu = getUniversityBundleBySlug("bharathidasan-university")!;
    const bduUg = bdu.programs.find((p) => p.level === "UG")!;
    const { container: ugContainer, unmount: unmountUg } = render(
      <CourseCatalogCard
        universitySlug={bdu.university.slug}
        universityName={bdu.university.name}
        program={bduUg}
        specializations={[]}
        programOptions={[]}
      />,
    );
    expect(within(ugContainer).getByText("Under Graduate")).toBeDefined();
    unmountUg();

    const ggu = getUniversityBundleBySlug("golden-gate-university")!;
    const gguDoc = ggu.programs.find((p) => p.level === "Doctorate")!;
    const { container: docContainer, unmount: unmountDoc } = render(
      <CourseCatalogCard
        universitySlug={ggu.university.slug}
        universityName={ggu.university.name}
        program={gguDoc}
        specializations={[]}
        programOptions={[]}
      />,
    );
    expect(within(docContainer).getByText("Doctorate")).toBeDefined();
    unmountDoc();
  });
});
