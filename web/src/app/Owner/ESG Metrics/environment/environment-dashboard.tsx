import type React from "react";
import { useEffect } from "react";
import {
  useFetchESGMetricById,
  useFetchESGMetrics,
} from "@/Hooks/Service/ESG Metrics/Company";
import { useAppSelector } from "@/Redux/Store";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Loader2, RefreshCw, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useReportStore } from "@/lib/report-store";
import EnvironmentScoreOverview from "./Components/environment-score-overview";
import EnvironmentMetricsTable from "./Components/environment-metrics-table";
import EnvironmentCategoryBreakdown from "./Components/environment-category-breakdown";
import EnvironmentPerformanceMetrics from "./Components/environment-performance-metrics";
import EnvironmentForecastChart from "./Components/environment-forecast-chart";

const EnvironmentDashboard: React.FC = () => {
  const { state } = useFetchESGMetrics();

  const currentMetricsArray = useAppSelector(
    (state) => state.EsgMetrics.currentMetrics
  );

  const currentMetrics = currentMetricsArray ?? null;

  const { isLoading, refetch: FetchData } = useFetchESGMetricById({
    id: currentMetrics?._id ?? "",
  });

  const environments = useAppSelector(
    (state) => state.EnvironmentMetrics.environments
  );

  useEffect(() => {
    FetchData();
  }, [FetchData]);
  const { addToReport } = useReportStore();

  const handleAddToReport = (componentId: string, title: string) => {
    addToReport({
      id: componentId,
      title,
      category: "environment",
      type: "chart",
    });
  };

  // Helper function to safely format scores
  const formatScore = (score?: number) => {
    if (score === undefined || score === null) return "N/A";
    return `${score.toFixed(1)}/100`;
  };

  // Helper function to get rating text
  const getRatingText = (score?: number) => {
    if (score === undefined || score === null) return "Non disponible";
    return score > 70
      ? "Excellent"
      : score > 50
      ? "Bon"
      : score > 30
      ? "Moyen"
      : "Faible";
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight">
          Tableau de Bord Environnement
        </h2>
        <Button
          variant="outline"
          onClick={() => FetchData()}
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
      ) : !currentMetrics ||
        !Array.isArray(environments) ||
        environments.length === 0 ? (
        <div className="text-center py-10">
          <h3 className="text-lg font-medium">
            Aucune donnée environnementale disponible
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
                <CardTitle className="text-sm font-medium">
                  Score Environnement
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">
                  {formatScore(currentMetrics.environment_score)}
                </div>
                <p className="text-xs text-muted-foreground">
                  {getRatingText(currentMetrics.environment_score)}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">
                  Nombre de Métriques
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{environments.length}</div>
                <p className="text-xs text-muted-foreground">
                  Métriques environnementales suivies
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">
                  Précision Moyenne
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">
                  {environments.length > 0
                    ? (
                        environments.reduce(
                          (acc, env) =>
                            acc + (env.performance_metrics?.R2 ?? 0),
                          0
                        ) / environments.length
                      ).toFixed(1)
                    : "0.0"}
                  %
                </div>
                <p className="text-xs text-muted-foreground">
                  R² moyen des modèles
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
                  {currentMetrics.updatedAt
                    ? new Date(currentMetrics.updatedAt).toLocaleDateString(
                        "fr-FR"
                      )
                    : "N/A"}
                </div>
                <p className="text-xs text-muted-foreground">
                  {currentMetrics.updatedAt
                    ? new Date(currentMetrics.updatedAt).toLocaleTimeString(
                        "fr-FR"
                      )
                    : ""}
                </p>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList>
              <TabsTrigger value="overview">Vue d'ensemble</TabsTrigger>
              <TabsTrigger value="metrics">Métriques</TabsTrigger>
              <TabsTrigger value="forecasts">Prévisions</TabsTrigger>
              <TabsTrigger value="performance">Performance</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <div>
                      <CardTitle>
                        Vue d'ensemble des scores environnementaux
                      </CardTitle>
                      <CardDescription>
                        Répartition des scores par catégorie environnementale
                      </CardDescription>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        handleAddToReport(
                          "environment-score-overview",
                          "Vue d'ensemble des scores environnementaux"
                        )
                      }
                    >
                      Ajouter au rapport
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <EnvironmentScoreOverview
                      environmentData={environments}
                      overallScore={currentMetrics.environment_score}
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <div>
                      <CardTitle>Répartition par catégorie</CardTitle>
                      <CardDescription>
                        Répartition des métriques par catégorie environnementale
                      </CardDescription>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        handleAddToReport(
                          "environment-category-breakdown",
                          "Répartition par catégorie environnementale"
                        )
                      }
                    >
                      Ajouter au rapport
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <EnvironmentCategoryBreakdown
                      environmentData={environments}
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="metrics" className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <div>
                      <CardTitle>Métriques environnementales</CardTitle>
                      <CardDescription>
                        Liste des métriques environnementales suivies
                      </CardDescription>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        handleAddToReport(
                          "environment-metrics-table",
                          "Métriques environnementales"
                        )
                      }
                    >
                      Ajouter au rapport
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <EnvironmentMetricsTable environmentData={environments} />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="forecasts" className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <div>
                      <CardTitle>Prévisions environnementales</CardTitle>
                      <CardDescription>
                        Prévisions des métriques environnementales
                      </CardDescription>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        handleAddToReport(
                          "environment-forecast-chart",
                          "Prévisions environnementales"
                        )
                      }
                    >
                      Ajouter au rapport
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <EnvironmentForecastChart
                      environmentData={environments[0]}
                    />
                  </div>
                </CardContent>
              </Card>

              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {environments.slice(0, 12).map((env) => (
                  <Card key={env._id}>
                    <CardHeader>
                      <CardTitle className="text-lg">
                        {env.target_name}
                      </CardTitle>
                      <CardDescription>
                        {env.environmentSpecificData?.category ??
                          "Catégorie non spécifiée"}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-sm text-muted-foreground">
                            Dernière valeur:
                          </span>
                          <span className="font-medium">
                            {env.training_data.target.values[
                              env.training_data.target.values.length - 1
                            ].toFixed(2)}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-muted-foreground">
                            Prévision:
                          </span>
                          <span className="font-medium">
                            {env.forecasts.values[0].toFixed(2)}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-muted-foreground">
                            Variation:
                          </span>
                          <span
                            className={`font-medium ${
                              env.forecasts.values[0] >
                              env.training_data.target.values[
                                env.training_data.target.values.length - 1
                              ]
                                ? "text-green-600"
                                : "text-red-600"
                            }`}
                          >
                            {(
                              (env.forecasts.values[0] /
                                env.training_data.target.values[
                                  env.training_data.target.values.length - 1
                                ] -
                                1) *
                              100
                            ).toFixed(2)}
                            %
                          </span>
                        </div>
                      </div>
                      <div className="mt-4">
                        <Link
                          to={`/owner/esg-metrics/model-dashboard/environment/${encodeURIComponent(
                            env.model_path
                          )}/${encodeURIComponent(env.target_name)}`}
                        >
                          <Button variant="outline" className="w-full">
                            Voir les détails
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </Button>
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="performance" className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <div>
                      <CardTitle>Performance des modèles</CardTitle>
                      <CardDescription>
                        Métriques de performance des modèles environnementaux
                      </CardDescription>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        handleAddToReport(
                          "environment-performance-metrics",
                          "Performance des modèles environnementaux"
                        )
                      }
                    >
                      Ajouter au rapport
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <EnvironmentPerformanceMetrics
                      environmentData={environments}
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </>
      )}
    </div>
  );
};

export default EnvironmentDashboard;
