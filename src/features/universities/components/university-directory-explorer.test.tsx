// @vitest-environment jsdom
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

const pushMock = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: pushMock }),
}));

import { resolveUniversityDestinationHref } from "../data/catalog";
import { UNIVERSITIES_CATALOG } from "../data/universities-data";
import { UniversityDirectoryExplorer } from "./university-directory-explorer";

describe("UniversityDirectoryExplorer View Details navigation", () => {
  it("routes single-programme universities directly to their course page and multi-programme universities to their profile", () => {
    render(<UniversityDirectoryExplorer />);

    const buttons = screen.getAllByRole("button", { name: /View Details/i });
    expect(buttons).toHaveLength(UNIVERSITIES_CATALOG.length);

    buttons.forEach((button, index) => {
      const university = UNIVERSITIES_CATALOG[index]!;
      fireEvent.click(button);
      expect(pushMock).toHaveBeenCalledWith(resolveUniversityDestinationHref(university));
    });

    expect(
      resolveUniversityDestinationHref({ id: "golden-gate-university", slug: "golden-gate-university" }),
    ).toBe("/universities/golden-gate-university/online-dba/");
    expect(
      resolveUniversityDestinationHref({ id: "amrita-university", slug: "amrita-university" }),
    ).toBe("/universities/amrita-university/");
  });
});
