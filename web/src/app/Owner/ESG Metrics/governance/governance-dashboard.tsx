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
import GovernanceScoreOverview from "./Components/governance-score-overview";
import GovernanceMetricsTable from "./Components/governance-metrics-table";
import GovernanceCategoryBreakdown from "./Components/governance-category-breakdown";
import GovernancePerformanceMetrics from "./Components/governance-performance-metrics";
import GovernanceForecastChart from "./Components/governance-forecast-chart";

const GovernanceDashboard: React.FC = () => {
  const { state } = useFetchESGMetrics();

  const currentMetricsArray = useAppSelector(
    (state) => state.EsgMetrics.currentMetrics
  );

  const currentMetrics = currentMetricsArray ?? null;

  const { isLoading, refetch: FetchData } = useFetchESGMetricById({
    id: currentMetrics?._id ?? "",
  });
  const governances = useAppSelector(
    (state) => state.GovernanceMetrics.governances
  );

  useEffect(() => {
    FetchData();
  }, [FetchData]);
  const { addToReport } = useReportStore();

  const handleAddToReport = (componentId: string, title: string) => {
    addToReport({
      id: componentId,
      title,
      category: "governance",
      type: "chart",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight">
          Tableau de Bord Gouvernance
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
          <Loader2 className="w-8 h-8 animate-spin text-purple-600" />
        </div>
      ) : !currentMetrics || governances.length === 0 ? (
        <div className="text-center py-10">
          <h3 className="text-lg font-medium">
            Aucune donnée de gouvernance disponible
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
                  Score Gouvernance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">
                  {currentMetrics.governance_score.toFixed(1)}/100
                </div>
                <p className="text-xs text-muted-foreground">
                  {currentMetrics.governance_score > 70
                    ? "Excellent"
                    : currentMetrics.governance_score > 50
                    ? "Bon"
                    : currentMetrics.governance_score > 30
                    ? "Moyen"
                    : "Faible"}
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
                <div className="text-3xl font-bold">{governances.length}</div>
                <p className="text-xs text-muted-foreground">
                  Métriques de gouvernance suivies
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
                  {(
                    (governances.reduce(
                      (acc, gov) => acc + (gov.performance_metrics.R2 ?? 0),
                      0
                    ) /
                      governances.length) *
                    100
                  ).toFixed(1)}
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
                  {new Date(
                    currentMetrics.updatedAt ?? Date.now()
                  ).toLocaleDateString("fr-FR")}
                </div>
                <p className="text-xs text-muted-foreground">
                  {new Date(
                    currentMetrics.updatedAt ?? Date.now()
                  ).toLocaleTimeString("fr-FR")}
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
                        Vue d'ensemble des scores de gouvernance
                      </CardTitle>
                      <CardDescription>
                        Répartition des scores par catégorie de gouvernance
                      </CardDescription>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        handleAddToReport(
                          "governance-score-overview",
                          "Vue d'ensemble des scores de gouvernance"
                        )
                      }
                    >
                      Ajouter au rapport
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <GovernanceScoreOverview
                      governanceData={governances}
                      overallScore={currentMetrics.governance_score}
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
                        Répartition des métriques par catégorie de gouvernance
                      </CardDescription>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        handleAddToReport(
                          "governance-category-breakdown",
                          "Répartition par catégorie de gouvernance"
                        )
                      }
                    >
                      Ajouter au rapport
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <GovernanceCategoryBreakdown governanceData={governances} />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="metrics" className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <div>
                      <CardTitle>Métriques de gouvernance</CardTitle>
                      <CardDescription>
                        Liste des métriques de gouvernance suivies
                      </CardDescription>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        handleAddToReport(
                          "governance-metrics-table",
                          "Métriques de gouvernance"
                        )
                      }
                    >
                      Ajouter au rapport
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <GovernanceMetricsTable governanceData={governances} />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="forecasts" className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <div>
                      <CardTitle>Prévisions de gouvernance</CardTitle>
                      <CardDescription>
                        Prévisions des métriques de gouvernance
                      </CardDescription>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        handleAddToReport(
                          "governance-forecast-chart",
                          "Prévisions de gouvernance"
                        )
                      }
                    >
                      Ajouter au rapport
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <GovernanceForecastChart governanceData={governances[0]} />
                  </div>
                </CardContent>
              </Card>

              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {governances.slice(0, 3).map((gov) => (
                  <Card key={gov._id}>
                    <CardHeader>
                      <CardTitle className="text-lg">
                        {gov.target_name}
                      </CardTitle>
                      <CardDescription>
                        {gov.governanceSpecificData?.category ??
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
                            {gov.training_data.target.values[
                              gov.training_data.target.values.length - 1
                            ].toFixed(2)}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-muted-foreground">
                            Prévision:
                          </span>
                          <span className="font-medium">
                            {gov.forecasts.values[0].toFixed(2)}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-muted-foreground">
                            Variation:
                          </span>
                          <span
                            className={`font-medium ${
                              gov.forecasts.values[0] >
                              gov.training_data.target.values[
                                gov.training_data.target.values.length - 1
                              ]
                                ? "text-green-600"
                                : "text-red-600"
                            }`}
                          >
                            {(
                              (gov.forecasts.values[0] /
                                gov.training_data.target.values[
                                  gov.training_data.target.values.length - 1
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
                          to={`/owner/esg-metrics/model-dashboard/governance/${encodeURIComponent(
                            gov.model_path
                          )}/${encodeURIComponent(gov.target_name)}`}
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
                        Métriques de performance des modèles de gouvernance
                      </CardDescription>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        handleAddToReport(
                          "governance-performance-metrics",
                          "Performance des modèles de gouvernance"
                        )
                      }
                    >
                      Ajouter au rapport
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <GovernancePerformanceMetrics
                      governanceData={governances}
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

export default GovernanceDashboard;
