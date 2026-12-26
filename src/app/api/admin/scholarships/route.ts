import { handleAdminScholarshipsGet } from "@/features/scholarships/server/handlers";

export async function GET(request: Request): Promise<Response> {
  return handleAdminScholarshipsGet(request);
}
