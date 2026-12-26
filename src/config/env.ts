import "server-only";

import {
  parseApiEnv,
  parseRuntimeEnv,
  parseServerEnv,
  type ApiEnv,
  type RuntimeEnv,
  type ServerEnv,
} from "./env.schema";

let cachedRuntime: RuntimeEnv | undefined;
let cachedServer: ServerEnv | undefined;
let cachedApi: ApiEnv | undefined;

export function getRuntimeEnv(): RuntimeEnv {
  cachedRuntime ??= parseRuntimeEnv(process.env);
  return cachedRuntime;
}

export function getServerEnv(): ServerEnv {
  cachedServer ??= parseServerEnv(process.env);
  return cachedServer;
}

export function getApiEnv(): ApiEnv {
  cachedApi ??= parseApiEnv(process.env);
  return cachedApi;
}
