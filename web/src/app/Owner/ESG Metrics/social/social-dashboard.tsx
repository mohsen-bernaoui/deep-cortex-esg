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

const SocialDashboard: React.FC = () => {
  useFetchESGMetrics();

  const currentMetricsArray = useAppSelector(
    (state) => state.EsgMetrics.currentMetrics
  );
  const currentMetrics = currentMetricsArray ?? null;
  const { isLoading, refetch: FetchData } = useFetchESGMetricById({
    id: currentMetrics?._id ?? "",
  });
  const socials = useAppSelector((state) => state.SocialMetrics.socials);

  useEffect(() => {
    FetchData();
  }, [FetchData]);

  const { addToReport } = useReportStore();

  const handleAddToReport = (componentId: string, title: string) => {
    addToReport({
      id: componentId,
      title,
      category: "social",
      type: "chart",
    });
  };

  if (isLoading) {
    return <LoadingState color="blue" />;
  }

  if (!currentMetrics || !Array.isArray(socials) || socials.length === 0) {
    return <EmptyState type="social" />;
  }

  return (
    <div className="space-y-6">
      <DashboardHeader isLoading={isLoading} onRefresh={FetchData} />
      <MetricsSummaryCards currentMetrics={currentMetrics} socials={socials} />
      <DashboardTabs
        currentMetrics={currentMetrics}
        socials={socials}
        onAddToReport={handleAddToReport}
      />
    </div>
  );
};

export default SocialDashboard;
