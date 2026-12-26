import { useAppSelector } from "@/Redux/Store";
import EnvironmentScoreOverview from "../../environment/Components/environment-score-overview";
import EnvironmentCategoryBreakdown from "../../environment/Components/environment-category-breakdown";
import EnvironmentMetricsTable from "../../environment/Components/environment-metrics-table";
import EnvironmentPerformanceMetrics from "../../environment/Components/environment-performance-metrics";
import EnvironmentForecastChart from "../../environment/Components/environment-forecast-chart";

export function EnvironmentComponents({ item, modelData }: any) {
  const currentMetricsArray = useAppSelector(
    (state) => state.EsgMetrics.metrics
  );
  const ensureArray = (data: any) => (Array.isArray(data) ? data : [data]);
  switch (item.id) {
    case "environment-score-overview":
      return (
        <div className="h-80">
          <EnvironmentScoreOverview
            environmentData={ensureArray(modelData)}
            overallScore={currentMetricsArray?.environment_score ?? 0}
          />
        </div>
      );
    case "environment-category-breakdown":
      return (
        <div className="h-80">
          <EnvironmentCategoryBreakdown
            environmentData={ensureArray(modelData)}
          />
        </div>
      );
    case "environment-metrics-table":
      return (
        <EnvironmentMetricsTable environmentData={ensureArray(modelData)} />
      );
    case "environment-performance-metrics":
      return (
        <div className="h-80">
          <EnvironmentPerformanceMetrics
            environmentData={ensureArray(modelData)}
          />
        </div>
      );
    // case "environment-forecast-chart":
    //   return (
    //     <div className="h-80">
    //       <EnvironmentForecastChart
    //         environmentData={ensureArray(modelData)[0]}
    //       />
    //     </div>
    //   );
    default:
      return null;
  }
}
