import { describe, expect, it } from "vitest";
import { z } from "zod";

import { legacyEnvelopeSchema } from "@/schemas/legacy-envelope";

import { unwrapLegacyEnvelope } from "./envelope";

const schema = legacyEnvelopeSchema(z.object({ insertId: z.number() }));

describe("unwrapLegacyEnvelope", () => {
  it("returns data for a successful envelope", () => {
    const envelope = schema.parse({
      status: 200,
      error: false,
      message: "ok",
      data: { insertId: 7 },
    });
    expect(unwrapLegacyEnvelope(envelope, "crmLead")).toEqual({ insertId: 7 });
  });

  it.each([
    { status: 200, error: true, message: "Email already exists" },
    { status: 400, message: "Bad request", data: { insertId: 1 } },
    { status: 200, error: false },
  ])("rejects %o as backend_rejected", (body) => {
    const envelope = schema.parse(body);
    expect(() => unwrapLegacyEnvelope(envelope, "crmLead")).toThrowError(
      expect.objectContaining({ kind: "backend_rejected", endpoint: "crmLead" }),
    );
  });

  it("accepts object-shaped validation messages", () => {
    expect(() => schema.parse({ status: 422, message: { email: "invalid" } })).not.toThrow();
  });
});
