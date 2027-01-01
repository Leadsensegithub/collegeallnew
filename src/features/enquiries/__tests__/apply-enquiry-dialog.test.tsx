// @vitest-environment jsdom
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("@/features/universities/components/university-video-section", () => ({
  UniversityVideoSection: () => null,
}));

import { ApplyEnquiryDialog } from "@/features/home/components/apply-enquiry-dialog";
import { UniversityProfileView } from "@/features/universities/components/university-profile-view";
import { getUniversityBundleBySlug } from "@/features/universities/data/catalog";
import { LEAD_API_BASE_URL } from "@/services/api/lead-api";

describe("ApplyEnquiryDialog production API integration", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    window.history.replaceState(null, "", "/");
  });

  it("submits Talk to a Counsellor to /counsellor-enquiry with exact payload", async () => {
    window.history.replaceState(null, "", "/universities/liba/online-pgdm/");
    const fetchMock = vi.fn().mockResolvedValue(
      Response.json({
        success: true,
        message: "COUNSELLOR_ENQUIRY_CREATED",
        data: {
          name: "Sneha Iyer",
          phone: "9876543210",
          bitrix24: { status: "200", lead_id: "1179231", duplicate: false },
        },
      }),
    );
    vi.stubGlobal("fetch", fetchMock);

    render(<ApplyEnquiryDialog triggerLabel="Talk to a Counsellor" placement="header_nav" />);

    fireEvent.click(screen.getByRole("button", { name: /Talk to a Counsellor/i }));
    const dialog = screen.getByRole("dialog");

    fireEvent.change(within(dialog).getByLabelText(/Full Name/i), {
      target: { value: "Sneha Iyer" },
    });
    fireEvent.change(within(dialog).getByLabelText(/Email Address/i), {
      target: { value: "sneha@example.com" },
    });
    fireEvent.change(within(dialog).getByLabelText(/Mobile Number/i), {
      target: { value: "9876543210" },
    });

    const submitBtn = within(dialog).getByRole("button", { name: /Request a call back/i });
    fireEvent.click(submitBtn);
    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(within(dialog).getByRole("heading", { name: "Enquiry Submitted" })).toBeDefined();
    });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(dialog.classList.contains("is-success-mode")).toBe(true);
    expect(dialog.querySelector(".cb-sch-left-panel")).toBeNull();
    expect(within(dialog).getByRole("button", { name: "Close modal" })).toBeDefined();
    expect(within(dialog).getByText("Thank you for reaching out to CollegeAll. Our admission counsellor will connect with you shortly.")).toBeDefined();
    expect(within(dialog).queryByText(/Reference ID/i)).toBeNull();

    // Clicking Done transitions directly from success to closed without flickering back to form
    fireEvent.click(within(dialog).getByRole("button", { name: "Done" }));
    const closingDialog = screen.queryByRole("dialog");
    if (closingDialog) {
      expect(closingDialog.classList.contains("is-success-mode")).toBe(true);
      expect(closingDialog.querySelector(".cb-sch-left-panel")).toBeNull();
      expect(within(closingDialog).queryByLabelText(/Full Name/i)).toBeNull();
    }

    // Reopening resets cleanly back to a fresh form
    fireEvent.click(screen.getByRole("button", { name: /Talk to a Counsellor/i }));
    const reopened = await waitFor(() => screen.getByRole("dialog"));
    expect(reopened.classList.contains("is-success-mode")).toBe(false);
    expect(within(reopened).getByLabelText(/Full Name/i)).toBeDefined();
    expect(within(reopened).queryByRole("heading", { name: "Enquiry Submitted" })).toBeNull();

    const [url, init] = fetchMock.mock.calls[0]! as [string, RequestInit];
    expect(url).toBe(`${LEAD_API_BASE_URL}/counsellor-enquiry`);
    expect(new Headers(init.headers).get("Content-Type")).toBe("application/json");
    const sent = JSON.parse(String(init.body)) as Record<string, unknown>;
    expect(sent).toEqual({
      enquiryType: "counsellor_enquiry",
      fullName: "Sneha Iyer",
      email: "sneha@example.com",
      phone: "9876543210",
      page_url: window.location.href,
    });
  });

  it("validates required name, email, and 10-digit mobile before calling any API", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    render(
      <ApplyEnquiryDialog variant="apply" triggerLabel="Apply Now" defaultCourse="Online MBA" />,
    );

    fireEvent.click(screen.getByRole("button", { name: /Apply Now/i }));
    const dialog = screen.getByRole("dialog");

    fireEvent.click(within(dialog).getByRole("button", { name: /^Apply Now$/i }));
    expect(within(dialog).getByText("Enter your full name.")).toBeDefined();
    expect(within(dialog).getByText("Enter a valid email address.")).toBeDefined();
    expect(within(dialog).getByText("Enter a valid 10-digit mobile number.")).toBeDefined();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("submits Course Apply Now to /course-application, rejects HTTP 200 success:false without clearing fields, and confirms on real success", async () => {
    window.history.replaceState(null, "", "/universities/golden-gate-university/online-dba/");
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(
        Response.json({ success: false, message: "Temporary validation busy. Retry shortly." }),
      )
      .mockResolvedValueOnce(
        Response.json({
          success: true,
          message: "COURSE_APPLICATION_DUPLICATE_REUSED",
          data: {
            name: "Arjun Menon",
            phone: "9123456789",
            bitrix24: { status: "200", lead_id: "1179232", duplicate: true },
          },
        }),
      );
    vi.stubGlobal("fetch", fetchMock);

    render(
      <ApplyEnquiryDialog
        variant="apply"
        triggerLabel="Apply Now"
        programShortName="Online DBA"
        defaultUniversity="Golden Gate University"
        defaultCourse="Online DBA"
        universityId="ggu"
        courseId="ggu-online-dba"
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: /Apply Now/i }));
    const dialog = screen.getByRole("dialog");

    const nameInput = within(dialog).getByLabelText(/Full Name/i) as HTMLInputElement;
    const emailInput = within(dialog).getByLabelText(/Email Address/i) as HTMLInputElement;
    const phoneInput = within(dialog).getByLabelText(/Mobile Number/i) as HTMLInputElement;

    fireEvent.change(nameInput, { target: { value: "Arjun Menon" } });
    fireEvent.change(emailInput, { target: { value: "arjun@example.com" } });
    fireEvent.change(phoneInput, { target: { value: "9123456789" } });

    fireEvent.click(within(dialog).getByRole("button", { name: /^Apply Now$/i }));

    await waitFor(() => {
      expect(
        within(dialog).getByText(/Temporary validation busy\. Retry shortly\./i),
      ).toBeDefined();
    });
    expect(within(dialog).queryByRole("heading", { name: "Enquiry Submitted" })).toBeNull();
    expect(nameInput.value).toBe("Arjun Menon");
    expect(emailInput.value).toBe("arjun@example.com");
    expect(phoneInput.value).toBe("9123456789");

    fireEvent.click(within(dialog).getByRole("button", { name: /^Apply Now$/i }));
    await waitFor(() => {
      expect(within(dialog).getByRole("heading", { name: "Enquiry Submitted" })).toBeDefined();
    });
    expect(dialog.classList.contains("is-success-mode")).toBe(true);
    expect(dialog.querySelector(".cb-sch-left-panel")).toBeNull();
    expect(within(dialog).getByRole("button", { name: "Close modal" })).toBeDefined();
    expect(within(dialog).getByText("Thank you for reaching out to CollegeAll. Our admission counsellor will connect with you shortly.")).toBeDefined();
    expect(within(dialog).queryByText(/Reference ID/i)).toBeNull();

    // Clicking Done transitions directly from success to closed without flickering back to form
    fireEvent.click(within(dialog).getByRole("button", { name: "Done" }));
    const closingDialog = screen.queryByRole("dialog");
    if (closingDialog) {
      expect(closingDialog.classList.contains("is-success-mode")).toBe(true);
      expect(closingDialog.querySelector(".cb-sch-left-panel")).toBeNull();
      expect(within(closingDialog).queryByLabelText(/Full Name/i)).toBeNull();
    }

    // Reopening resets cleanly back to a fresh form
    fireEvent.click(screen.getByRole("button", { name: /Apply Now/i }));
    const reopened = await waitFor(() => screen.getByRole("dialog"));
    expect(reopened.classList.contains("is-success-mode")).toBe(false);
    expect(within(reopened).getByLabelText(/Full Name/i)).toBeDefined();
    expect(within(reopened).queryByRole("heading", { name: "Enquiry Submitted" })).toBeNull();

    const [secondUrl, secondInit] = fetchMock.mock.calls[1]! as [string, RequestInit];
    expect(secondUrl).toBe(`${LEAD_API_BASE_URL}/course-application`);
    const sent = JSON.parse(String(secondInit.body)) as Record<string, unknown>;
    expect(sent).toEqual({
      fullName: "Arjun Menon",
      email: "arjun@example.com",
      phone: "9123456789",
      preferredUniversity: "Golden Gate University",
      universityId: "ggu",
      course: "Online DBA",
      courseId: "ggu-online-dba",
      page_url: window.location.href,
    });
  });

  it("submits University Profile Apply Now on /universities/bharathidasan-university/ to /university-application", async () => {
    window.history.replaceState(null, "", "/universities/bharathidasan-university/");
    const bduBundle = getUniversityBundleBySlug("bharathidasan-university");
    expect(bduBundle).toBeDefined();

    const fetchMock = vi.fn().mockResolvedValue(
      Response.json({
        success: true,
        message: "UNIVERSITY_APPLICATION_DUPLICATE_REUSED",
        data: {
          name: "Kavya Raman",
          phone: "9876543211",
          bitrix24: { status: "200", lead_id: "1179233", duplicate: true },
        },
      }),
    );
    vi.stubGlobal("fetch", fetchMock);

    render(<UniversityProfileView bundle={bduBundle!} />);

    const applyButtons = screen.getAllByRole("button", { name: /Apply Now/i });
    fireEvent.click(applyButtons[0]!);

    const dialog = await waitFor(() => screen.getByRole("dialog"));
    fireEvent.change(within(dialog).getByLabelText(/Full Name/i), {
      target: { value: "Kavya Raman" },
    });
    fireEvent.change(within(dialog).getByLabelText(/Email Address/i), {
      target: { value: "kavya@example.com" },
    });
    fireEvent.change(within(dialog).getByLabelText(/Mobile Number/i), {
      target: { value: "9876543211" },
    });

    fireEvent.click(within(dialog).getByRole("button", { name: /^Apply Now$/i }));

    await waitFor(() => {
      expect(within(dialog).getByRole("heading", { name: "Enquiry Submitted" })).toBeDefined();
    });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0]! as [string, RequestInit];
    expect(url).toBe(`${LEAD_API_BASE_URL}/university-application`);
    const sent = JSON.parse(String(init.body)) as Record<string, unknown>;
    expect(sent).toEqual({
      fullName: "Kavya Raman",
      email: "kavya@example.com",
      phone: "9876543211",
      preferredUniversity: "Bharathidasan University",
      universityId: "bharathidasan",
      page_url: window.location.href,
    });
  });
});
