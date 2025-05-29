import { useEffect } from "react";
import { useAppSelector } from "@/Redux/Store";
import { useFetchCategoryMetrics } from "@/Hooks/Service/ESG Metrics/Company";
import { useReportStore } from "@/lib/report-store";
import EnvironmentScoreOverview from "../environment/Components/environment-score-overview";
import EnvironmentCategoryBreakdown from "../environment/Components/environment-category-breakdown";
import EnvironmentMetricsTable from "../environment/Components/environment-metrics-table";
import EnvironmentPerformanceMetrics from "../environment/Components/environment-performance-metrics";
import EnvironmentForecastChart from "../environment/Components/environment-forecast-chart";

interface ReportComponentRendererProps {
  item: any;
}

export function ReportComponentRenderer({
  item,
}: ReportComponentRendererProps) {
  const { updateReportItemData } = useReportStore();

  const { isLoading, refetch } = useFetchCategoryMetrics({
    category: item.category ?? "",
    model_path: item.modelPath ? decodeURIComponent(item.modelPath) : undefined,
    target_name: item.targetName
      ? decodeURIComponent(item.targetName)
      : undefined,
  });

  // Get the model data based on category
  const environmentData = useAppSelector(
    (state) => state.EnvironmentMetrics.currentEnvironment
  );

  const socialData = useAppSelector(
    (state) => state.SocialMetrics.currentSocial
  );

  const governanceData = useAppSelector(
    (state) => state.GovernanceMetrics.currentGovernance
  );

  const currentMetricsArray = useAppSelector(
    (state) => state.EsgMetrics.currentMetrics
  );

  const getModelData = () => {
    if (item.category === "environment") {
      return environmentData;
    } else if (item.category === "social") {
      return socialData;
    } else if (item.category === "governance") {
      return governanceData;
    }
    return null;
  };

  const modelData = getModelData();

  useEffect(() => {
    if (modelData && !isLoading) {
      updateReportItemData(item.id, modelData);
    }
  }, [modelData, isLoading, item.id, updateReportItemData]);

  useEffect(() => {
    refetch();
  }, [refetch]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
      </div>
    );
  }

  if (!modelData) {
    return (
      <div className="text-center py-8">
        <p className="text-muted-foreground">
          Aucune donnée disponible pour ce composant
        </p>
      </div>
    );
  }

  // Render the appropriate component based on the item id
  switch (item.id) {
    case "environment-score-overview":
      return (
        <div className="h-80">
          <EnvironmentScoreOverview
            environmentData={Array.isArray(modelData) ? modelData : [modelData]}
            overallScore={currentMetricsArray?.environment_score || 0}
          />
        </div>
      );

    case "environment-category-breakdown":
      return (
        <div className="h-80">
          <EnvironmentCategoryBreakdown
            environmentData={Array.isArray(modelData) ? modelData : [modelData]}
          />
        </div>
      );

    case "environment-metrics-table":
      return (
        <EnvironmentMetricsTable
          environmentData={Array.isArray(modelData) ? modelData : [modelData]}
        />
      );

    case "environment-performance-metrics":
      return (
        <div className="h-80">
          <EnvironmentPerformanceMetrics
            environmentData={Array.isArray(modelData) ? modelData : [modelData]}
          />
        </div>
      );

    case "environment-forecast-chart":
      return (
        <div className="h-80">
          <EnvironmentForecastChart
            environmentData={
              Array.isArray(modelData) ? modelData[0] : modelData
            }
          />
        </div>
      );

    default:
      return (
        <div className="text-center py-8">
          <p className="text-muted-foreground">
            Composant non reconnu: {item.id}
          </p>
        </div>
      );
  }
}
