import type React from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { useFetchCategoryMetrics } from "@/Hooks/Service/ESG Metrics/Company";
import type { RootState } from "@/Redux/Store";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Loader2, RefreshCw } from "lucide-react";
import { useReportStore } from "@/lib/report-store";
import ModelFeatureImportance from "./model-feature-importance";
import ModelForecastChart from "./model-forecast-chart";
import ModelPerformanceMetrics from "./model-performance-metrics";
import ModelComparisonChart from "./model-comparison-chart";
import ModelDataTable from "./model-data-table";

const ModelDashboard: React.FC = () => {
  const { category, modelPath, targetName } = useParams<{
    category: string;
    modelPath: string;
    targetName: string;
  }>();

  const { data, isLoading, refetch } = useFetchCategoryMetrics({
    category: category ?? "",
    model_path: modelPath ? decodeURIComponent(modelPath) : undefined,
    target_name: targetName ? decodeURIComponent(targetName) : undefined,
  });

  const { addToReport } = useReportStore();

  // Get the model data based on category
  const environmentData = useSelector((state: RootState) =>
    state.EnvironmentMetrics.environments.find(
      (env) =>
        env.model_path === decodeURIComponent(modelPath ?? "") &&
        env.target_name === decodeURIComponent(targetName ?? "")
    )
  );

  const socialData = useSelector((state: RootState) =>
    state.SocialMetrics.socials.find(
      (soc) =>
        soc.model_path === decodeURIComponent(modelPath ?? "") &&
        soc.target_name === decodeURIComponent(targetName ?? "")
    )
  );

  const governanceData = useSelector((state: RootState) =>
    state.GovernanceMetrics.governances.find(
      (gov) =>
        gov.model_path === decodeURIComponent(modelPath ?? "") &&
        gov.target_name === decodeURIComponent(targetName ?? "")
    )
  );

  const getModelData = () => {
    if (category === "environment") {
      return environmentData;
    } else if (category === "social") {
      return socialData;
    } else if (category === "governance") {
      return governanceData;
    }
    return null;
  };

  const modelData = getModelData();

  const handleAddToReport = (componentId: string, title: string) => {
    addToReport({
      id: componentId,
      title,
      category: category ?? "model",
      type: "chart",
    });
  };

  const getCategoryColor = () => {
    switch (category) {
      case "environment":
        return "text-green-600";
      case "social":
        return "text-blue-600";
      case "governance":
        return "text-purple-600";
      default:
        return "text-gray-600";
    }
  };

  const getCategoryBgColor = () => {
    switch (category) {
      case "environment":
        return "bg-green-100 text-green-800";
      case "social":
        return "bg-blue-100 text-blue-800";
      case "governance":
        return "bg-purple-100 text-purple-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center space-x-2">
            <h2 className="text-3xl font-bold tracking-tight">
              {decodeURIComponent(targetName ?? "")}
            </h2>
            <span
              className={`px-2 py-1 text-xs font-medium rounded-full ${getCategoryBgColor()}`}
            >
              {category?.charAt(0).toUpperCase() + category?.slice(1)}
            </span>
          </div>
          <p className="text-muted-foreground">
            {decodeURIComponent(modelPath ?? "")}
          </p>
        </div>
        <Button
          variant="outline"
          onClick={() => refetch()}
          disabled={isLoading}
        >
          {isLoading ? (
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
          ) : (
            <RefreshCw className="w-4 h-4 mr-2" />
          )}
          Actualiser
        </Button>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center h-64">
          <Loader2 className="w-8 h-8 animate-spin text-green-600" />
        </div>
      ) : !modelData ? (
        <div className="text-center py-10">
          <h3 className="text-lg font-medium">
            Aucune donnée de modèle disponible
          </h3>
          <p className="text-gray-500 dark:text-gray-400 mt-2">
            Veuillez synchroniser les données ESG pour commencer.
          </p>
        </div>
      ) : (
        <>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">R²</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">
                  {(modelData.performance_metrics.R2 ?? 0).toFixed(3)}
                </div>
                <p className="text-xs text-muted-foreground">
                  Coefficient de détermination
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">RMSE</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">
                  {(modelData.performance_metrics.RMSE ?? 0).toFixed(3)}
                </div>
                <p className="text-xs text-muted-foreground">
                  Erreur quadratique moyenne
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">MAE</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">
                  {(modelData.performance_metrics.MAE ?? 0).toFixed(3)}
                </div>
                <p className="text-xs text-muted-foreground">
                  Erreur absolue moyenne
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">
                  Dernière Mise à Jour
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-xl font-medium">
                  {new Date(
                    modelData.updatedAt ?? Date.now()
                  ).toLocaleDateString("fr-FR")}
                </div>
                <p className="text-xs text-muted-foreground">
                  {new Date(
                    modelData.updatedAt ?? Date.now()
                  ).toLocaleTimeString("fr-FR")}
                </p>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList>
              <TabsTrigger value="overview">Vue d'ensemble</TabsTrigger>
              <TabsTrigger value="forecasts">Prévisions</TabsTrigger>
              <TabsTrigger value="performance">Performance</TabsTrigger>
              <TabsTrigger value="data">Données</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <div>
                      <CardTitle>Vue d'ensemble du modèle</CardTitle>
                      <CardDescription>
                        Informations générales sur le modèle et ses performances
                      </CardDescription>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        handleAddToReport(
                          "model-overview",
                          `Vue d'ensemble - ${decodeURIComponent(
                            targetName ?? ""
                          )}`
                        )
                      }
                    >
                      Ajouter au rapport
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <ModelOverview
                      modelData={modelData}
                      category={category ?? ""}
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <div>
                      <CardTitle>Importance des caractéristiques</CardTitle>
                      <CardDescription>
                        Impact relatif de chaque caractéristique sur les
                        prédictions du modèle
                      </CardDescription>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        handleAddToReport(
                          "model-feature-importance",
                          `Importance des caractéristiques - ${decodeURIComponent(
                            targetName ?? ""
                          )}`
                        )
                      }
                    >
                      Ajouter au rapport
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <ModelFeatureImportance modelData={modelData} />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="forecasts" className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <div>
                      <CardTitle>Prévisions du modèle</CardTitle>
                      <CardDescription>
                        Prévisions futures et comparaison avec les données
                        historiques
                      </CardDescription>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        handleAddToReport(
                          "model-forecast-chart",
                          `Prévisions - ${decodeURIComponent(targetName ?? "")}`
                        )
                      }
                    >
                      Ajouter au rapport
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <ModelForecastChart modelData={modelData} />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="performance" className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <div>
                      <CardTitle>Métriques de performance</CardTitle>
                      <CardDescription>
                        Évaluation détaillée des performances du modèle
                      </CardDescription>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        handleAddToReport(
                          "model-performance-metrics",
                          `Métriques de performance - ${decodeURIComponent(
                            targetName ?? ""
                          )}`
                        )
                      }
                    >
                      Ajouter au rapport
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <ModelPerformanceMetrics modelData={modelData} />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <div>
                      <CardTitle>Comparaison des modèles</CardTitle>
                      <CardDescription>
                        Comparaison des performances entre les différents
                        modèles
                      </CardDescription>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        handleAddToReport(
                          "model-comparison-chart",
                          `Comparaison des modèles - ${decodeURIComponent(
                            targetName ?? ""
                          )}`
                        )
                      }
                    >
                      Ajouter au rapport
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <ModelComparisonChart modelData={modelData} />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="data" className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <div>
                      <CardTitle>Données du modèle</CardTitle>
                      <CardDescription>
                        Données d'entraînement et de test utilisées par le
                        modèle
                      </CardDescription>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        handleAddToReport(
                          "model-data-table",
                          `Données du modèle - ${decodeURIComponent(
                            targetName ?? ""
                          )}`
                        )
                      }
                    >
                      Ajouter au rapport
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <ModelDataTable modelData={modelData} />
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </>
      )}
    </div>
  );
};

export default ModelDashboard;
