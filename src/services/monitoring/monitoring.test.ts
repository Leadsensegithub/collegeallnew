import { afterEach, describe, expect, it, vi } from "vitest";

import { ApiError } from "@/services/api/api-error";

import { reportError, setMonitoringReporter, trackMetric } from "./monitoring";

afterEach(() => {
  setMonitoringReporter(null);
});

describe("monitoring adapter", () => {
  it("forwards errors and metrics to a custom reporter", () => {
    const captureError = vi.fn();
    const recordMetric = vi.fn();
    setMonitoringReporter({ captureError, recordMetric });

    const err = new Error("failure");
    reportError(err, { method: "GET", path: "/courses/", routeType: "render" });
    trackMetric({ name: "home.render", value: 12, unit: "ms", tags: { cached: true } });

    expect(captureError).toHaveBeenCalledWith(err, {
      method: "GET",
      path: "/courses/",
      routeType: "render",
    });
    expect(recordMetric).toHaveBeenCalledWith({
      name: "home.render",
      value: 12,
      unit: "ms",
      tags: { cached: true },
    });
  });

  it("strips query parameters and secrets in default error logging", () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    const err = new ApiError({
      kind: "server_error",
      endpoint: "crmLead",
      status: 500,
      backendMessage: "student@example.com",
    });

    reportError(err, { area: "/apply/?email=student@example.com" });

    expect(spy).toHaveBeenCalledTimes(1);
    const serialized = JSON.stringify(spy.mock.calls[0]);
    expect(serialized).toContain("/apply/");
    expect(serialized).not.toContain("student@example.com");
  });
});
