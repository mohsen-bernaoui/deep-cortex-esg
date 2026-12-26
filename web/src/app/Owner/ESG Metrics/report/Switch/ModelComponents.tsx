import { HistoricalTrendsChart } from "../../model/charts/historical-trends";
import { ForecastChart } from "../../model/charts/forecast-chart";
import { ModelWeightsChart } from "../../model/charts/model-weights";
import { PerformanceMetricsChart } from "../../model/charts/performance-metrics";
import { EnergyDistributionChart } from "../../model/charts/energy-distribution";
import { EmissionsChart } from "../../model/charts/emissions-chart";
import { YearlyComparisonChart } from "../../model/charts/yearly-comparison";
import { FeatureImportanceChart } from "../../model/charts/feature-importance";
import { FeatureCorrelationChart } from "../../model/charts/feature-correlation";
import { ModelComparisonChart } from "../../model/charts/model-comparison";
import { PredictionAccuracyChart } from "../../model/charts/prediction-accuracy";
import { ForecastTable } from "../../model/tables/forecast-table";
import { ModelDetailsTable } from "../../model/tables/model-details-table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface ModelComponentsProps {
  item: any;
  modelData: any;
}

export function ModelComponents({ item, modelData }: ModelComponentsProps) {
  // Use the stored modelData from the item if available, otherwise use the passed modelData
  const dataToUse = item.modelData ?? modelData;

  if (!dataToUse) {
    return (
      <div className="text-center py-8">
        <p className="text-muted-foreground">
          Données du modèle non disponibles
        </p>
      </div>
    );
  }

  // Extract base component ID by stripping the known suffix that was appended in report-store
  // Format: `${baseId}-${category}-${modelPath}-${targetName}` — modelPath/targetName may contain hyphens
  let baseId: string;
  if (item.isModelSpecific && item.category != null && item.modelPath != null && item.targetName != null) {
    const suffix = `-${item.category}-${item.modelPath}-${item.targetName}`;
    baseId = item.id.endsWith(suffix) ? item.id.slice(0, -suffix.length) : item.id;
  } else {
    baseId = item.id;
  }

  // RAG Description Component
  const RagDescription = () => {
    if (!dataToUse.rag_analysis?.generated_text) {
      return null;
    }

    return (
      <Card className="mb-4 border-blue-100">
        <CardHeader className="bg-blue-50 border-b border-blue-100">
          <CardTitle className="text-blue-800 text-lg">
            Analyse IA - {dataToUse.target_name}
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4">
          <div className="prose prose-sm max-w-none">
            <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
              {dataToUse.rag_analysis.generated_text}
            </p>
          </div>
          <div className="mt-4 text-xs text-gray-500 border-t pt-2">
            <p>Modèle utilisé: {dataToUse.rag_analysis.model_used}</p>
            <p>
              Dernière mise à jour:{" "}
              {new Date(dataToUse.rag_analysis.last_updated).toLocaleDateString(
                "fr-FR"
              )}
            </p>
          </div>
        </CardContent>
      </Card>
    );
  };

  // Render the appropriate model-specific component based on the item id
  switch (baseId) {
    case "historical-trends":
      return (
        <div>
          <RagDescription />
          <div className="h-80">
            <HistoricalTrendsChart data={dataToUse} height={320} />
          </div>
        </div>
      );

    case "historical-trends-large":
      return (
        <div>
          <RagDescription />
          <div className="h-96">
            <HistoricalTrendsChart data={dataToUse} height={384} />
          </div>
        </div>
      );

    case "forecast-chart":
      return (
        <div>
          <RagDescription />
          <div className="h-80">
            <ForecastChart data={dataToUse} height={320} />
          </div>
        </div>
      );

    case "forecast-chart-large":
      return (
        <div>
          <RagDescription />
          <div className="h-96">
            <ForecastChart data={dataToUse} height={384} />
          </div>
        </div>
      );

    case "model-weights":
      return (
        <div>
          <RagDescription />
          <div className="h-80">
            <ModelWeightsChart data={dataToUse} height={320} />
          </div>
        </div>
      );

    case "model-weights-detailed":
      return (
        <div>
          <RagDescription />
          <div className="h-96">
            <ModelWeightsChart data={dataToUse} height={384} />
          </div>
        </div>
      );

    case "performance-metrics":
      return (
        <div>
          <RagDescription />
          <div className="h-80">
            <PerformanceMetricsChart data={dataToUse} height={320} />
          </div>
        </div>
      );

    case "energy-distribution":
      return (
        <div>
          <RagDescription />
          <div className="h-80">
            <EnergyDistributionChart data={dataToUse} height={320} />
          </div>
        </div>
      );

    case "emissions-chart":
      return (
        <div>
          <RagDescription />
          <div className="h-80">
            <EmissionsChart data={dataToUse} height={320} />
          </div>
        </div>
      );

    case "yearly-comparison":
      return (
        <div>
          <RagDescription />
          <div className="h-80">
            <YearlyComparisonChart data={dataToUse} height={320} />
          </div>
        </div>
      );

    case "feature-importance":
      return (
        <div>
          <RagDescription />
          <div className="h-80">
            <FeatureImportanceChart data={dataToUse} height={320} />
          </div>
        </div>
      );

    case "feature-correlation":
      return (
        <div>
          <RagDescription />
          <div className="h-80">
            <FeatureCorrelationChart data={dataToUse} height={320} />
          </div>
        </div>
      );

    case "model-comparison":
      return (
        <div>
          <RagDescription />
          <div className="h-80">
            <ModelComparisonChart data={dataToUse} height={320} />
          </div>
        </div>
      );

    case "model-forecast-comparison":
      return (
        <div>
          <RagDescription />
          <div className="h-80">
            <ModelComparisonChart
              data={dataToUse}
              height={320}
              showForecast={true}
            />
          </div>
        </div>
      );

    case "prediction-accuracy":
      return (
        <div>
          <RagDescription />
          <div className="h-80">
            <PredictionAccuracyChart data={dataToUse} height={320} />
          </div>
        </div>
      );

    case "forecast-table":
      return (
        <div>
          <RagDescription />
          <ForecastTable data={dataToUse} />
        </div>
      );

    case "model-details":
      return (
        <div>
          <RagDescription />
          <ModelDetailsTable data={dataToUse} />
        </div>
      );

    default:
      return (
        <div className="text-center py-8">
          <p className="text-muted-foreground">
            Composant de modèle non reconnu: {item.id}
          </p>
        </div>
      );
  }
}
