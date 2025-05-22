import type React from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Loader2, RefreshCw, PlusCircle } from "lucide-react";
import { CategorySpecificMetrics } from "./category-specific-metrics";
import { HistoricalTrendsChart } from "./charts/historical-trends";
import { ForecastChart } from "./charts/forecast-chart";
import { ModelWeightsChart } from "./charts/model-weights";
import { PerformanceMetricsChart } from "./charts/performance-metrics";
import { EnergyDistributionChart } from "./charts/energy-distribution";
import { EmissionsChart } from "./charts/emissions-chart";
import { YearlyComparisonChart } from "./charts/yearly-comparison";
import { PredictionAccuracyChart } from "./charts/prediction-accuracy";
import { ModelComparisonChart } from "./charts/model-comparison";
import { ModelDetailsTable } from "./tables/model-details-table";
import { ForecastTable } from "./tables/forecast-table";
import { FeatureImportanceChart } from "./charts/feature-importance";
import { FeatureCorrelationChart } from "./charts/feature-correlation";

interface ESGMetricsDisplayProps {
  isLoading: boolean;
  refetch: () => void;
  modelData: any;
  category: string;
  handleAddToReport: (componentId: string, title: string) => void;
  getCategoryColor: () => string;
  getCategoryBgColor: () => string;
}

export const ESGMetricsDisplay: React.FC<ESGMetricsDisplayProps> = ({
  isLoading,
  refetch,
  modelData,
  category,
  handleAddToReport,
  getCategoryColor,
  getCategoryBgColor,
}) => {
  const [activeTab, setActiveTab] = useState("apercu");

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <span className="ml-2">Chargement des données...</span>
      </div>
    );
  }

  if (!modelData) {
    return (
      <div className="flex flex-col items-center justify-center h-96 space-y-4">
        <p className="text-lg text-muted-foreground">
          Aucune donnée disponible pour ce modèle
        </p>
        <Button
          onClick={() => refetch()}
          variant="outline"
          className="flex items-center"
        >
          <RefreshCw className="mr-2 h-4 w-4" />
          Actualiser
        </Button>
      </div>
    );
  }

  const getCategorySpecificData = () => {
    if (category === "environment") {
      return modelData.environmentSpecificData;
    } else if (category === "social") {
      return modelData.socialSpecificData;
    } else if (category === "governance") {
      return modelData.governanceSpecificData;
    }
    return null;
  };

  const categorySpecificData = getCategorySpecificData();
  const categoryColor = getCategoryColor();
  const categoryBgColor = getCategoryBgColor();

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center">
            <span className={categoryColor}>{modelData.target_name}</span>
          </h1>
          <p className="text-muted-foreground mt-1">
            Modèle: {modelData.model_name} | Dernière mise à jour:{" "}
            {new Date(
              modelData.lastUpdated || modelData.updatedAt || ""
            ).toLocaleDateString("fr-FR")}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span
            className={`px-3 py-1 rounded-full text-sm font-medium ${categoryBgColor}`}
          >
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </span>
          <Button
            onClick={() => refetch()}
            variant="outline"
            size="sm"
            className="flex items-center"
          >
            <RefreshCw className="mr-2 h-4 w-4" />
            Actualiser
          </Button>
        </div>
      </div>

      {categorySpecificData && (
        <CategorySpecificMetrics
          data={categorySpecificData}
          category={category}
          categoryColor={categoryColor}
          categoryBgColor={categoryBgColor}
        />
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-muted-foreground">
                  Précision du Modèle
                </p>
              </div>
              <div className="flex items-baseline mt-2">
                <p className="text-2xl font-bold">
                  {(modelData.performance_metrics.R2 * 100).toFixed(2)}%
                </p>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Coefficient de détermination (R²)
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-muted-foreground">
                  Erreur Moyenne
                </p>
              </div>
              <div className="flex items-baseline mt-2">
                <p className="text-2xl font-bold">
                  {modelData.performance_metrics.MAE?.toFixed(2)}
                </p>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Erreur absolue moyenne (MAE)
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-muted-foreground">
                  RMSE
                </p>
              </div>
              <div className="flex items-baseline mt-2">
                <p className="text-2xl font-bold">
                  {modelData.performance_metrics.RMSE?.toFixed(2)}
                </p>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Erreur quadratique moyenne
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-muted-foreground">
                  Prévision
                </p>
              </div>
              <div className="flex items-baseline mt-2">
                <p className="text-2xl font-bold">
                  {modelData.forecasts.values[
                    modelData.forecasts.values.length - 1
                  ]?.toFixed(2)}
                </p>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Horizon: {modelData.configuration.forecast_steps} périodes
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs
        value={activeTab}
        onValueChange={setActiveTab}
        className="space-y-4"
      >
        <TabsList className="grid grid-cols-2 md:grid-cols-5 lg:w-[800px]">
          <TabsTrigger value="apercu">Aperçu</TabsTrigger>
          <TabsTrigger value="historique">Historique</TabsTrigger>
          <TabsTrigger value="modeles">Modèles</TabsTrigger>
          <TabsTrigger value="previsions">Prévisions</TabsTrigger>
          <TabsTrigger value="caracteristiques">Caractéristiques</TabsTrigger>
        </TabsList>

        <TabsContent value="apercu" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="relative">
              <HistoricalTrendsChart data={modelData} />
              <Button
                size="sm"
                variant="ghost"
                className="absolute top-4 right-4"
                onClick={() =>
                  handleAddToReport("historical-trends", "Évolution Historique")
                }
              >
                <PlusCircle className="h-4 w-4 mr-1" />
                Ajouter au rapport
              </Button>
            </div>
            <div className="relative">
              <ForecastChart data={modelData} />
              <Button
                size="sm"
                variant="ghost"
                className="absolute top-4 right-4"
                onClick={() =>
                  handleAddToReport("forecast-chart", "Prévisions")
                }
              >
                <PlusCircle className="h-4 w-4 mr-1" />
                Ajouter au rapport
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="relative">
              <ModelWeightsChart data={modelData} />
              <Button
                size="sm"
                variant="ghost"
                className="absolute top-4 right-4"
                onClick={() =>
                  handleAddToReport("model-weights", "Poids des Modèles")
                }
              >
                <PlusCircle className="h-4 w-4 mr-1" />
                Ajouter au rapport
              </Button>
            </div>
            <div className="relative">
              <PerformanceMetricsChart data={modelData} />
              <Button
                size="sm"
                variant="ghost"
                className="absolute top-4 right-4"
                onClick={() =>
                  handleAddToReport(
                    "performance-metrics",
                    "Métriques de Performance"
                  )
                }
              >
                <PlusCircle className="h-4 w-4 mr-1" />
                Ajouter au rapport
              </Button>
            </div>
          </div>
          {category === "environment" && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <div className="relative">
                <EnergyDistributionChart data={modelData} />
                <Button
                  size="sm"
                  variant="ghost"
                  className="absolute top-4 right-4"
                  onClick={() =>
                    handleAddToReport(
                      "energy-distribution",
                      "Distribution Énergétique"
                    )
                  }
                >
                  <PlusCircle className="h-4 w-4 mr-1" />
                  Ajouter au rapport
                </Button>
              </div>
              <div className="relative">
                <EmissionsChart data={modelData} />
                <Button
                  size="sm"
                  variant="ghost"
                  className="absolute top-4 right-4"
                  onClick={() =>
                    handleAddToReport("emissions-chart", "Émissions")
                  }
                >
                  <PlusCircle className="h-4 w-4 mr-1" />
                  Ajouter au rapport
                </Button>
              </div>
              <div className="relative">
                <YearlyComparisonChart data={modelData} />
                <Button
                  size="sm"
                  variant="ghost"
                  className="absolute top-4 right-4"
                  onClick={() =>
                    handleAddToReport(
                      "yearly-comparison",
                      "Comparaison Annuelle"
                    )
                  }
                >
                  <PlusCircle className="h-4 w-4 mr-1" />
                  Ajouter au rapport
                </Button>
              </div>
            </div>
          )}
        </TabsContent>

        <TabsContent value="historique" className="space-y-4">
          <div className="grid grid-cols-1 gap-4">
            <div className="relative">
              <HistoricalTrendsChart data={modelData} height={500} />
              <Button
                size="sm"
                variant="ghost"
                className="absolute top-4 right-4"
                onClick={() =>
                  handleAddToReport(
                    "historical-trends-large",
                    "Évolution Historique Détaillée"
                  )
                }
              >
                <PlusCircle className="h-4 w-4 mr-1" />
                Ajouter au rapport
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="relative">
              <YearlyComparisonChart data={modelData} height={400} />
              <Button
                size="sm"
                variant="ghost"
                className="absolute top-4 right-4"
                onClick={() =>
                  handleAddToReport("yearly-comparison", "Comparaison Annuelle")
                }
              >
                <PlusCircle className="h-4 w-4 mr-1" />
                Ajouter au rapport
              </Button>
            </div>
            <div className="relative">
              <PredictionAccuracyChart data={modelData} height={400} />
              <Button
                size="sm"
                variant="ghost"
                className="absolute top-4 right-4"
                onClick={() =>
                  handleAddToReport(
                    "prediction-accuracy",
                    "Précision des Prédictions"
                  )
                }
              >
                <PlusCircle className="h-4 w-4 mr-1" />
                Ajouter au rapport
              </Button>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="modeles" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="relative">
              <ModelComparisonChart data={modelData} />
              <Button
                size="sm"
                variant="ghost"
                className="absolute top-4 right-4"
                onClick={() =>
                  handleAddToReport(
                    "model-comparison",
                    "Comparaison des Modèles"
                  )
                }
              >
                <PlusCircle className="h-4 w-4 mr-1" />
                Ajouter au rapport
              </Button>
            </div>
            <div className="relative">
              <ModelWeightsChart data={modelData} height={400} />
              <Button
                size="sm"
                variant="ghost"
                className="absolute top-4 right-4"
                onClick={() =>
                  handleAddToReport(
                    "model-weights-detailed",
                    "Poids des Modèles Détaillés"
                  )
                }
              >
                <PlusCircle className="h-4 w-4 mr-1" />
                Ajouter au rapport
              </Button>
            </div>
          </div>
          <div className="relative">
            <ModelDetailsTable data={modelData} />
            <Button
              size="sm"
              variant="ghost"
              className="absolute top-4 right-4"
              onClick={() =>
                handleAddToReport("model-details", "Détails des Modèles")
              }
            >
              <PlusCircle className="h-4 w-4 mr-1" />
              Ajouter au rapport
            </Button>
          </div>
        </TabsContent>

        <TabsContent value="previsions" className="space-y-4">
          <div className="grid grid-cols-1 gap-4">
            <div className="relative">
              <ForecastChart data={modelData} height={500} />
              <Button
                size="sm"
                variant="ghost"
                className="absolute top-4 right-4"
                onClick={() =>
                  handleAddToReport(
                    "forecast-chart-large",
                    "Prévisions Détaillées"
                  )
                }
              >
                <PlusCircle className="h-4 w-4 mr-1" />
                Ajouter au rapport
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="relative">
              <ModelComparisonChart data={modelData} showForecast={true} />
              <Button
                size="sm"
                variant="ghost"
                className="absolute top-4 right-4"
                onClick={() =>
                  handleAddToReport(
                    "model-forecast-comparison",
                    "Prévisions par Modèle"
                  )
                }
              >
                <PlusCircle className="h-4 w-4 mr-1" />
                Ajouter au rapport
              </Button>
            </div>
            <div className="relative">
              <ForecastTable data={modelData} />
              <Button
                size="sm"
                variant="ghost"
                className="absolute top-4 right-4"
                onClick={() =>
                  handleAddToReport("forecast-table", "Tableau des Prévisions")
                }
              >
                <PlusCircle className="h-4 w-4 mr-1" />
                Ajouter au rapport
              </Button>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="caracteristiques" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="relative">
              <FeatureImportanceChart data={modelData} />
              <Button
                size="sm"
                variant="ghost"
                className="absolute top-4 right-4"
                onClick={() =>
                  handleAddToReport(
                    "feature-importance",
                    "Importance des Caractéristiques"
                  )
                }
              >
                <PlusCircle className="h-4 w-4 mr-1" />
                Ajouter au rapport
              </Button>
            </div>
            <div className="relative">
              <FeatureCorrelationChart data={modelData} />
              <Button
                size="sm"
                variant="ghost"
                className="absolute top-4 right-4"
                onClick={() =>
                  handleAddToReport(
                    "feature-correlation",
                    "Corrélation des Caractéristiques"
                  )
                }
              >
                <PlusCircle className="h-4 w-4 mr-1" />
                Ajouter au rapport
              </Button>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};
