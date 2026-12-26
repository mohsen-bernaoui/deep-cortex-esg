import type React from "react";
import { useEffect } from "react";
import {
  useFetchESGMetricById,
  useFetchESGMetrics,
} from "@/Hooks/Service/ESG Metrics/Company";
import { useAppSelector } from "@/Redux/Store";
import { useReportStore } from "@/lib/report-store";
import DashboardHeader from "./Layouts/dashboard-header";
import MetricsSummaryCards from "./Layouts/metrics-summary-cards";
import DashboardTabs from "./Layouts/dashboard-tabs";
import LoadingState from "./Layouts/loading-state";
import EmptyState from "./Layouts/empty-state";

const EnvironmentDashboard: React.FC = () => {
  useFetchESGMetrics();

  const currentMetricsArray = useAppSelector(
    (state) => state.EsgMetrics.currentMetrics
  );

  const currentMetrics = currentMetricsArray ?? null;

  const { isLoading, refetch: FetchData } = useFetchESGMetricById({
    id: currentMetrics?._id ?? "",
  });

  const environments = useAppSelector(
    (state) => state.EnvironmentMetrics.environments
  );

  useEffect(() => {
    FetchData();
  }, [FetchData]);

  const { addToReport } = useReportStore();

  const handleAddToReport = (componentId: string, title: string) => {
    addToReport({
      id: componentId,
      title,
      category: "environment",
      type: "chart",
    });
  };

  if (isLoading) {
    return <LoadingState />;
  }

  if (
    !currentMetrics ||
    !Array.isArray(environments) ||
    environments.length === 0
  ) {
    return <EmptyState />;
  }

  return (
    <div className="space-y-6">
      <DashboardHeader isLoading={isLoading} onRefresh={FetchData} />

      <MetricsSummaryCards
        currentMetrics={currentMetrics}
        environments={environments}
      />

      <DashboardTabs
        currentMetrics={currentMetrics}
        environments={environments}
        onAddToReport={handleAddToReport}
      />
    </div>
  );
};

export default EnvironmentDashboard;
