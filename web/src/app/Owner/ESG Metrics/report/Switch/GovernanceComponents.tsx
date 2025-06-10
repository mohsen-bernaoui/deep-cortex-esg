import { useAppSelector } from "@/Redux/Store";
import GovernanceScoreOverview from "../../governance/Components/governance-score-overview";
import GovernanceCategoryBreakdown from "../../governance/Components/governance-category-breakdown";
import GovernanceMetricsTable from "../../governance/Components/governance-metrics-table";
import GovernancePerformanceMetrics from "../../governance/Components/governance-performance-metrics";
import GovernanceForecastChart from "../../governance/Components/governance-forecast-chart";
export function GovernanceComponents({ item, modelData }: any) {
  const currentMetricsArray = useAppSelector(
    (state) => state.EsgMetrics.metrics
  );
  const ensureArray = (data: any) => (Array.isArray(data) ? data : [data]);
  switch (item.id) {
    case "governance-score-overview":
      return (
        <div className="h-80">
          <GovernanceScoreOverview
            governanceData={Array.isArray(modelData) ? modelData : [modelData]}
            overallScore={currentMetricsArray?.governance_score ?? 0}
          />
        </div>
      );

    case "governance-category-breakdown":
      return (
        <div className="h-80">
          <GovernanceCategoryBreakdown
            governanceData={Array.isArray(modelData) ? modelData : [modelData]}
          />
        </div>
      );

    case "governance-metrics-table":
      return (
        <GovernanceMetricsTable
          governanceData={Array.isArray(modelData) ? modelData : [modelData]}
        />
      );

    case "governance-performance-metrics":
      return (
        <div className="h-80">
          <GovernancePerformanceMetrics
            governanceData={Array.isArray(modelData) ? modelData : [modelData]}
          />
        </div>
      );

    // case "governance-forecast-chart":
    //   return (
    //     <div className="h-80">
    //       <GovernanceForecastChart
    //         governanceData={Array.isArray(modelData) ? modelData[0] : modelData}
    //       />
    //     </div>
    //   );
    default:
      return null;
  }
}
