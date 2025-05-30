import { useAppSelector } from "@/Redux/Store";
import ESGScoreOverview from "../../dashboard/Components/esg-score-overview";
import ESGCategoryBreakdown from "../../dashboard/Components/esg-category-breakdown";
import ESGScoreComparison from "../../dashboard/Components/esg-score-comparison";
import ESGScoreTimeline from "../../dashboard/Components/esg-score-timeline";
import ESGDataQuality from "../../dashboard/Components/esg-data-quality";

export function ESGComponents({ item, modelData }: any) {
  const currentMetricsArray = useAppSelector(
    (state) => state.EsgMetrics.metrics
  );
  const ensureArray = (data: any) => (Array.isArray(data) ? data : [data]);

  switch (item.id) {
    case "esg-score-overview":
      return (
        <div className="h-80">
          <ESGScoreOverview
            environmentScore={modelData?.environment_score ?? 0}
            socialScore={modelData?.social_score ?? 0}
            governanceScore={modelData?.governance_score ?? 0}
            overallScore={modelData?.overall_esg_score ?? 0}
          />
        </div>
      );
    case "esg-category-breakdown":
      return (
        <div className="h-80">
          <ESGCategoryBreakdown
            environmentCount={
              Array.isArray(modelData?.environment_metrics)
                ? modelData.environment_metrics.length
                : 0
            }
            socialCount={
              Array.isArray(modelData?.social_metrics)
                ? modelData.social_metrics.length
                : 0
            }
            governanceCount={
              Array.isArray(modelData?.governance_metrics)
                ? modelData.governance_metrics.length
                : 0
            }
          />
        </div>
      );
    case "esg-score-comparison":
      return (
        <div className="h-80">
          <ESGScoreComparison
            companyScores={{
              environment: modelData?.environment_score ?? 0,
              social: modelData?.social_score ?? 0,
              governance: modelData?.governance_score ?? 0,
              overall: modelData?.overall_esg_score ?? 0,
            }}
            industryAverages={{
              environment: 65,
              social: 60,
              governance: 70,
              overall: 65,
            }}
          />
        </div>
      );
    case "esg-score-timeline":
      return (
        <div className="h-80">
          <ESGScoreTimeline
            timelineData={[
              {
                date: "2023 Q1",
                environment: 60,
                social: 55,
                governance: 65,
                overall: 60,
              },
              {
                date: "2023 Q2",
                environment: 65,
                social: 60,
                governance: 68,
                overall: 64,
              },
              {
                date: "2023 Q3",
                environment: 68,
                social: 63,
                governance: 70,
                overall: 67,
              },
              {
                date: "2023 Q4",
                environment: modelData?.environment_score ?? 0,
                social: modelData?.social_score ?? 0,
                governance: modelData?.governance_score ?? 0,
                overall: modelData?.overall_esg_score ?? 0,
              },
            ]}
          />
        </div>
      );
    case "esg-data-quality":
      return (
        <div className="h-auto">
          <ESGDataQuality
            qualityScore={modelData?.metadata?.data_quality_score ?? 0}
            completenessScore={modelData?.metadata?.data_completeness ?? 0}
            generatedAt={
              new Date(modelData?.metadata?.generated_at ?? Date.now())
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
