// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Button, buttonVariants } from "./button";

describe("Button", () => {
  it("defaults to a primary, medium, non-submitting button", () => {
    render(<Button>Apply Now</Button>);
    const button = screen.getByRole("button", { name: "Apply Now" });
    expect(button.getAttribute("type")).toBe("button");
    expect(button.className).toContain("bg-primary");
    expect(button.className).toContain("rounded-full");
  });

  it.each([
    ["primary", "bg-primary"],
    ["navy", "bg-navy"],
    ["accent", "bg-accent"],
    ["outline", "border-border-strong"],
    ["ghost", "hover:bg-surface-sky"],
    ["link", "underline-offset-4"],
  ] as const)("variant %s uses its token classes", (variant, expected) => {
    expect(buttonVariants({ variant })).toContain(expected);
  });

  it("keeps an explicit submit type", () => {
    render(<Button type="submit">Send</Button>);
    expect(screen.getByRole("button", { name: "Send" }).getAttribute("type")).toBe("submit");
  });

  it("renders its child element with button styling when asChild", () => {
    render(
      <Button asChild variant="accent">
        <a href="/apply/">Apply</a>
      </Button>,
    );
    const link = screen.getByRole("link", { name: "Apply" });
    expect(link.getAttribute("href")).toBe("/apply/");
    expect(link.getAttribute("type")).toBeNull();
    expect(link.className).toContain("bg-accent");
  });

  it("does not fire clicks when disabled", async () => {
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Disabled
      </Button>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Disabled" }));
    expect(onClick).not.toHaveBeenCalled();
  });

  it("lets later classes override variant classes", () => {
    render(<Button className="bg-navy">Override</Button>);
    const className = screen.getByRole("button", { name: "Override" }).className;
    expect(className).toContain("bg-navy");
    expect(className).not.toContain("bg-primary ");
  });
});
