import "server-only";

import { NextResponse } from "next/server";

import { logRequestError } from "@/lib/server-logger";

import {
  scholarshipAdminListQuerySchema,
  scholarshipAdminUpdateSchema,
  scholarshipApplicantInputSchema,
  type ScholarshipFieldErrors,
} from "../schemas";
import { requireAdminScholarshipAuth } from "./admin-auth";
import { resolveVerifiedProgrammeContext } from "./resolve-programme";
import {
  DuplicateScholarshipApplicationError,
  getScholarshipRepository,
  type ScholarshipRepository,
} from "./scholarship-repository";

function mapFieldErrors(
  issues: readonly { path: readonly PropertyKey[]; message: string }[],
): ScholarshipFieldErrors {
  const errors: ScholarshipFieldErrors = {};
  for (const issue of issues) {
    const key = issue.path[0];
    if (
      key === "firstName" ||
      key === "lastName" ||
      key === "phone" ||
      key === "email" ||
      key === "ugPercentage" ||
      key === "yearOfPassing" ||
      key === "workExperience"
    ) {
      errors[key] ??= issue.message;
    }
  }
  return errors;
}

export async function handleScholarshipApplyPost(
  request: Request,
  repository: ScholarshipRepository = getScholarshipRepository(),
): Promise<Response> {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid JSON request body." }, { status: 400 });
  }

  const parsed = scholarshipApplicantInputSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please review the highlighted fields and try again.",
        fieldErrors: mapFieldErrors(parsed.error.issues),
      },
      { status: 400 },
    );
  }

  const verifiedProgramme = resolveVerifiedProgrammeContext({
    universitySlug: parsed.data.universitySlug,
    universityId: parsed.data.universityId,
    programmeSlug: parsed.data.programmeSlug,
    programmeId: parsed.data.programmeId,
  });

  if (!verifiedProgramme) {
    return NextResponse.json(
      {
        ok: false,
        message: "The selected university or programme could not be verified.",
      },
      { status: 400 },
    );
  }

  try {
    const created = repository.createApplication(parsed.data, verifiedProgramme);

    return NextResponse.json(
      {
        ok: true,
        data: {
          applicationId: created.id,
          referenceId: created.referenceId,
          enquiryType: created.enquiryType,
          universityId: created.universityId,
          universityName: created.universityName,
          programmeId: created.programmeId,
          programmeName: created.programmeName,
          programmeFee: created.programmeFee,
          programmeUrl: created.programmeUrl,
          applicationStatus: created.applicationStatus,
          submittedAt: created.submittedAt,
        },
      },
      { status: 201 },
    );
  } catch (error) {
    if (error instanceof DuplicateScholarshipApplicationError) {
      return NextResponse.json(
        {
          ok: false,
          code: "DUPLICATE_APPLICATION",
          referenceId: error.referenceId,
          message: error.message,
        },
        { status: 409 },
      );
    }

    logRequestError(error, {
      method: "POST",
      path: "/api/scholarships/apply",
      routePath: "/api/scholarships/apply",
      routeType: "route",
    });

    return NextResponse.json(
      {
        ok: false,
        message: "Unable to process your scholarship application right now. Please try again.",
      },
      { status: 500 },
    );
  }
}

export async function handleAdminScholarshipsGet(
  request: Request,
  repository: ScholarshipRepository = getScholarshipRepository(),
): Promise<Response> {
  const auth = requireAdminScholarshipAuth(request);
  if (!auth.ok) {
    return NextResponse.json({ ok: false, message: auth.message }, { status: auth.status });
  }

  const url = new URL(request.url);
  const parsed = scholarshipAdminListQuerySchema.safeParse({
    status: url.searchParams.get("status") ?? undefined,
    universityId: url.searchParams.get("universityId") ?? undefined,
    search: url.searchParams.get("search") ?? undefined,
    limit: url.searchParams.get("limit") ?? undefined,
    offset: url.searchParams.get("offset") ?? undefined,
  });

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, message: "Invalid admin filter query parameters." },
      { status: 400 },
    );
  }

  const result = repository.listApplications({
    status: parsed.data.status,
    universityId: parsed.data.universityId,
    search: parsed.data.search,
    limit: parsed.data.limit,
    offset: parsed.data.offset,
  });

  return NextResponse.json({
    ok: true,
    data: {
      items: result.items,
      total: result.total,
      limit: parsed.data.limit,
      offset: parsed.data.offset,
    },
  });
}

export async function handleAdminScholarshipByIdGet(
  request: Request,
  id: string,
  repository: ScholarshipRepository = getScholarshipRepository(),
): Promise<Response> {
  const auth = requireAdminScholarshipAuth(request);
  if (!auth.ok) {
    return NextResponse.json({ ok: false, message: auth.message }, { status: auth.status });
  }

  const record = repository.getApplicationById(id);
  if (!record) {
    return NextResponse.json({ ok: false, message: "Application not found." }, { status: 404 });
  }

  return NextResponse.json({ ok: true, data: record });
}

export async function handleAdminScholarshipByIdPatch(
  request: Request,
  id: string,
  repository: ScholarshipRepository = getScholarshipRepository(),
): Promise<Response> {
  const auth = requireAdminScholarshipAuth(request);
  if (!auth.ok) {
    return NextResponse.json({ ok: false, message: auth.message }, { status: auth.status });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid JSON request body." }, { status: 400 });
  }

  const parsed = scholarshipAdminUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, message: "Invalid update payload for scholarship application." },
      { status: 400 },
    );
  }

  const updated = repository.updateApplication(id, parsed.data);
  if (!updated) {
    return NextResponse.json({ ok: false, message: "Application not found." }, { status: 404 });
  }

  return NextResponse.json({ ok: true, data: updated });
}
