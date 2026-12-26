import { useAppSelector } from "@/Redux/Store";
import SocialScoreOverview from "../../social/Components/social-score-overview";
import SocialCategoryBreakdown from "../../social/Components/social-category-breakdown";
import SocialMetricsTable from "../../social/Components/social-metrics-table";
import SocialPerformanceMetrics from "../../social/Components/social-performance-metrics";
import SocialForecastChart from "../../social/Components/social-forecast-chart";

export function SocialComponents({ item, modelData }: any) {
  const currentMetricsArray = useAppSelector(
    (state) => state.EsgMetrics.metrics
  );
  const ensureArray = (data: any) => (Array.isArray(data) ? data : [data]);

  switch (item.id) {
    case "social-score-overview":
      return (
        <div className="h-80">
          <SocialScoreOverview
            socialData={ensureArray(modelData)}
            overallScore={currentMetricsArray?.social_score ?? 0}
          />
        </div>
      );
    case "social-category-breakdown":
      return (
        <div className="h-80">
          <SocialCategoryBreakdown socialData={ensureArray(modelData)} />
        </div>
      );
    case "social-metrics-table":
      return <SocialMetricsTable socialData={ensureArray(modelData)} />;
    case "social-performance-metrics":
      return (
        <div className="h-80">
          <SocialPerformanceMetrics socialData={ensureArray(modelData)} />
        </div>
      );
    // case "social-forecast-chart":
    //   return (
    //     <div className="h-80">
    //       <SocialForecastChart socialData={ensureArray(modelData)[0]} />
    //     </div>
    //   );
    default:
      return null;
  }
}
