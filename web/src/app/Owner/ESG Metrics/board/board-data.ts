import { useQuery } from "react-query";
import api from "@/lib/api";

export type Pillar = "environment" | "social" | "governance";
export type Status = "reliable" | "weak" | "unusable";

export interface ModelMetric {
  _id: string;
  model_path: string;
  target_name: string;
  model_name: string;
  performance_metrics?: { R2?: number };
  test_data?: { actual?: Series };
  forecasts?: Series;
}
interface Series {
  dates: string[];
  values: number[];
}
export interface Board {
  syncedAt: string;
  environment: ModelMetric[];
  social: ModelMetric[];
  governance: ModelMetric[];
}

export const PILLARS: Record<Pillar, { label: string; path: string; accent: string }> = {
  environment: { label: "Environnement", path: "/owner/esg-metrics/environment-dashboard", accent: "text-emerald-600 dark:text-emerald-400" },
  social: { label: "Social", path: "/owner/esg-metrics/social-dashboard", accent: "text-sky-600 dark:text-sky-400" },
  governance: { label: "Gouvernance", path: "/owner/esg-metrics/governance-dashboard", accent: "text-violet-600 dark:text-violet-400" },
};

// Same threshold as api/utils/reliability.js.
export function statusOf(metric: ModelMetric): Status {
  const r2 = metric.performance_metrics?.R2;
  if (r2 === undefined || r2 < 0) return "unusable";
  return r2 >= 0.7 ? "reliable" : "weak";
}

export const title = (metric: ModelMetric) =>
  (metric.model_path.split("/").pop() ?? metric.target_name).replace(/_/g, " ");

export const group = (metric: ModelMetric) => metric.model_path.split("/")[0].replace(/_/g, " ");

export const modelLink = (pillar: Pillar, metric: ModelMetric) =>
  `/owner/esg-metrics/model-dashboard/${pillar}/${encodeURIComponent(metric.model_path)}/${encodeURIComponent(metric.target_name)}`;

export const formatValue = (value: number) =>
  new Intl.NumberFormat("fr-FR", { maximumFractionDigits: Math.abs(value) < 10 ? 2 : 0, notation: Math.abs(value) >= 1e6 ? "compact" : "standard" }).format(value);

/** Last measured value, the value at the end of the forecast, and the change between them. */
export function outlook(metric: ModelMetric) {
  const now = metric.test_data?.actual?.values.at(-1);
  const then = metric.forecasts?.values.at(-1);
  const year = metric.forecasts?.dates.at(-1)?.slice(0, 4);
  if (now === undefined || then === undefined) return null;
  return { now, then, year, change: now === 0 ? null : ((then - now) / Math.abs(now)) * 100 };
}

export function useBoard() {
  return useQuery<Board | null>("esg-board", async () => {
    const list = (await api.get("/esgmetrics/companies/metrics")).data.ESGMetric;
    if (!list?.length) return null;
    const detail = (await api.get(`/esgmetrics/companies/metrics/${list[0]._id}`)).data;
    return {
      syncedAt: list[0].metadata?.generated_at,
      environment: detail.EnvironmentMetrics ?? [],
      social: detail.SocialMetrics ?? [],
      governance: detail.GovernanceMetrics ?? [],
    };
  });
}
