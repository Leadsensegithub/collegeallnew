// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { Checkbox } from "./checkbox";
import { Field } from "./field";
import { Input } from "./input";
import { Label } from "./label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./select";
import { Textarea } from "./textarea";

describe("Field + Input", () => {
  it("links the label, hint and control", () => {
    render(
      <Field label="Full name" hint="As on your certificates." required>
        <Input />
      </Field>,
    );
    const input = screen.getByRole("textbox", { name: /Full name/ });
    expect(input.getAttribute("aria-required")).toBe("true");
    expect(input.getAttribute("aria-invalid")).toBeNull();
    const hintId = input.getAttribute("aria-describedby");
    expect(hintId).toBeTruthy();
    expect(document.getElementById(hintId!)?.textContent).toBe("As on your certificates.");
  });

  it("marks the control invalid and announces the error", () => {
    render(
      <Field label="Email" hint="We never share it." error="Enter a valid email address.">
        <Input type="email" />
      </Field>,
    );
    const input = screen.getByRole("textbox", { name: "Email" });
    expect(input.getAttribute("aria-invalid")).toBe("true");
    expect(screen.getByRole("alert").textContent).toBe("Enter a valid email address.");
    const describedBy = input.getAttribute("aria-describedby")!.split(" ");
    expect(describedBy).toHaveLength(2);
    expect(input.className).toContain("aria-invalid:border-danger");
  });

  it("supports textareas and typing", async () => {
    render(
      <Field label="Message">
        <Textarea />
      </Field>,
    );
    const textarea = screen.getByRole("textbox", { name: "Message" });
    await userEvent.type(textarea, "Hello");
    expect((textarea as HTMLTextAreaElement).value).toBe("Hello");
  });
});

describe("Checkbox", () => {
  it("toggles and is labelled", async () => {
    render(
      <>
        <Checkbox id="consent" />
        <Label htmlFor="consent">I agree</Label>
      </>,
    );
    const checkbox = screen.getByRole("checkbox", { name: "I agree" });
    expect(checkbox.getAttribute("aria-checked")).toBe("false");
    await userEvent.click(screen.getByText("I agree"));
    expect(checkbox.getAttribute("aria-checked")).toBe("true");
  });
});

describe("Select", () => {
  function renderSelect() {
    return render(
      <Field label="Course level" hint="Pick one">
        {(control) => (
          <Select name="level">
            <SelectTrigger {...control}>
              <SelectValue placeholder="Choose a level" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ug">Undergraduate</SelectItem>
              <SelectItem value="pg">Postgraduate</SelectItem>
              <SelectItem value="x" disabled>
                Unavailable
              </SelectItem>
            </SelectContent>
          </Select>
        )}
      </Field>,
    );
  }

  it("shows the placeholder, opens, and selects an option", async () => {
    const user = userEvent.setup();
    renderSelect();
    const trigger = screen.getByRole("combobox", { name: "Course level" });
    expect(trigger.textContent).toContain("Choose a level");
    expect(trigger.getAttribute("aria-describedby")).toBeTruthy();

    await user.click(trigger);
    expect(screen.getByRole("listbox")).toBeDefined();
    expect(screen.getByRole("option", { name: "Unavailable" }).getAttribute("aria-disabled")).toBe(
      "true",
    );

    await user.click(screen.getByRole("option", { name: "Postgraduate" }));
    expect(screen.queryByRole("listbox")).toBeNull();
    expect(trigger.textContent).toContain("Postgraduate");
  });

  it("can be operated with the keyboard", async () => {
    const user = userEvent.setup();
    renderSelect();
    const trigger = screen.getByRole("combobox", { name: "Course level" });
    trigger.focus();
    await user.keyboard("{Enter}");
    expect(screen.getByRole("listbox")).toBeDefined();
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("listbox")).toBeNull();
  });
});
