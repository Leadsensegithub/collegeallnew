import { handleScholarshipApplyPost } from "@/features/scholarships/server/handlers";

export async function POST(request: Request): Promise<Response> {
  return handleScholarshipApplyPost(request);
}
