import {
  buildRequestErrorLog,
  logRequestError,
  type RequestErrorContext,
} from "@/lib/server-logger";
import { stripQuery } from "@/utils/url";

export interface MonitoringErrorContext {
  readonly method?: string | undefined;
  readonly path?: string | undefined;
  readonly routePath?: string | undefined;
  readonly routeType?: string | undefined;
  readonly area?: string | undefined;
}

export interface MonitoringMetric {
  readonly name: string;
  readonly value: number;
  readonly unit?: "ms" | "count" | undefined;
  readonly tags?: Readonly<Record<string, string | number | boolean>> | undefined;
}

export interface MonitoringReporter {
  captureError(error: unknown, context?: MonitoringErrorContext): void;
  recordMetric?(metric: MonitoringMetric): void;
}

function toRequestErrorContext(context?: MonitoringErrorContext): RequestErrorContext {
  return {
    method: context?.method ?? "INTERNAL",
    path: stripQuery(context?.path ?? context?.area ?? "unknown"),
    routePath: context?.routePath,
    routeType: context?.routeType,
  };
}

const defaultReporter: MonitoringReporter = {
  captureError(error, context) {
    if (context?.method && context?.path) {
      logRequestError(error, {
        method: context.method,
        path: context.path,
        routePath: context.routePath,
        routeType: context.routeType,
      });
      return;
    }

    const payload = buildRequestErrorLog(error, toRequestErrorContext(context));
    console.error("[monitoring:error]", JSON.stringify(payload));
  },
  recordMetric(metric) {
    if (process.env.NODE_ENV === "development") {
      console.warn(
        "[monitoring:metric]",
        JSON.stringify({
          name: metric.name,
          value: metric.value,
          unit: metric.unit ?? "count",
          ...(metric.tags ? { tags: metric.tags } : {}),
        }),
      );
    }
  },
};

let activeReporter: MonitoringReporter = defaultReporter;

/** Override the active monitoring reporter (used for tests or future APM adapters). */
export function setMonitoringReporter(reporter: MonitoringReporter | null): void {
  activeReporter = reporter ?? defaultReporter;
}

/** Report a server or runtime failure through the configured monitoring adapter. */
export function reportError(error: unknown, context?: MonitoringErrorContext): void {
  activeReporter.captureError(error, context);
}

/** Emit a lightweight performance or operational metric when supported by the adapter. */
export function trackMetric(metric: MonitoringMetric): void {
  activeReporter.recordMetric?.(metric);
}
