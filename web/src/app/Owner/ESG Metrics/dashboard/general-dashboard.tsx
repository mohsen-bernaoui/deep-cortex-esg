

import type React from "react";
import { useSelector } from "react-redux";
import { useFetchESGMetrics } from "@/Hooks/Service/ESG Metrics/Company";
import type { RootState } from "@/Redux/Store";
import { useReportStore } from "@/lib/report-store";
import DashboardHeader from "./Layouts/dashboard-header";
import MetricsSummaryCards from "./Layouts/metrics-summary-cards";
import DashboardTabs from "./Layouts/dashboard-tabs";
import LoadingState from "./Layouts/loading-state";
import EmptyState from "./Layouts/empty-state";

const GeneralDashboard: React.FC = () => {
  const { isLoading, refetch } = useFetchESGMetrics();
  const currentMetricsArray = useSelector(
    (state: RootState) => state.EsgMetrics.currentMetrics
  );

  const currentMetrics = currentMetricsArray ?? null;
  const { addToReport } = useReportStore();

  const handleAddToReport = (componentId: string, title: string) => {
    addToReport({
      id: componentId,
      title,
      category: "general",
      type: "chart",
    });
  };

  if (isLoading) {
    return <LoadingState color="green" />;
  }

  if (!currentMetrics) {
    return <EmptyState type="general" />;
  }

  return (
    <div className="space-y-6">
      <DashboardHeader isLoading={isLoading} onRefresh={refetch} />
      <MetricsSummaryCards currentMetrics={currentMetrics} />
      <DashboardTabs
        currentMetrics={currentMetrics}
        onAddToReport={handleAddToReport}
      />
    </div>
  );
};

export default GeneralDashboard;
