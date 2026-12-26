import { cacheLife } from "next/cache";

/**
 * Current year, cached on the server with a daily lifetime so `new Date()`
 * stays valid under Cache Components without client-side render warnings.
 */
export async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <span>{new Date().getFullYear()}</span>;
}
