import {
  handleAdminScholarshipByIdGet,
  handleAdminScholarshipByIdPatch,
} from "@/features/scholarships/server/handlers";

export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> },
): Promise<Response> {
  const { id } = await context.params;
  return handleAdminScholarshipByIdGet(request, id);
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
): Promise<Response> {
  const { id } = await context.params;
  return handleAdminScholarshipByIdPatch(request, id);
}
