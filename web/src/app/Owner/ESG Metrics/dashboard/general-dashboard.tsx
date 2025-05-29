import type React from "react";
import { useSelector } from "react-redux";
import { useFetchESGMetrics } from "@/Hooks/Service/ESG Metrics/Company";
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
import ESGScoreOverview from "./Components/esg-score-overview";
import ESGScoreComparison from "./Components/esg-score-comparison";
import ESGScoreTimeline from "./Components/esg-score-timeline";
import ESGCategoryBreakdown from "./Components/esg-category-breakdown";
import ESGDataQuality from "./Components/esg-data-quality";
import { useReportStore } from "@/lib/report-store";

const GeneralDashboard: React.FC = () => {
  const { isLoading, refetch } = useFetchESGMetrics();
  const currentMetricsArray = useSelector(
    (state: RootState) => state.EsgMetrics.currentMetrics
  );

  const currentMetrics = currentMetricsArray ?? null;
  const { addToReport } = useReportStore();

  const handleAddToReport = (componentId: string, title: string) => {
    console.log(
      `Adding component ${componentId} to report with title: ${title}`
    );
    addToReport({
      id: componentId,
      title,
      category: "general",
      type: "chart",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight">
          Tableau de Bord ESG
        </h2>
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
      ) : !currentMetrics ? (
        <div className="text-center py-10">
          <h3 className="text-lg font-medium">Aucune donnée ESG disponible</h3>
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
                  Score ESG Global
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">
                  {currentMetrics.overall_esg_score !== undefined
                    ? currentMetrics.overall_esg_score.toFixed(1)
                    : "N/A"}
                  /100
                </div>
                <p className="text-xs text-muted-foreground">
                  {currentMetrics.overall_esg_score !== undefined
                    ? currentMetrics.overall_esg_score > 70
                      ? "Excellent"
                      : currentMetrics.overall_esg_score > 50
                      ? "Bon"
                      : currentMetrics.overall_esg_score > 30
                      ? "Moyen"
                      : "Faible"
                    : "Non disponible"}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">
                  Score Environnement
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">
                  {currentMetrics.environment_score !== undefined
                    ? currentMetrics.environment_score.toFixed(1)
                    : "N/A"}
                  /100
                </div>
                <p className="text-xs text-muted-foreground">
                  {currentMetrics.environment_score !== undefined
                    ? currentMetrics.environment_score > 70
                      ? "Excellent"
                      : currentMetrics.environment_score > 50
                      ? "Bon"
                      : currentMetrics.environment_score > 30
                      ? "Moyen"
                      : "Faible"
                    : "Non disponible"}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">
                  Score Social
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">
                  {currentMetrics.social_score !== undefined
                    ? currentMetrics.social_score.toFixed(1)
                    : "N/A"}
                  /100
                </div>
                <p className="text-xs text-muted-foreground">
                  {currentMetrics.social_score !== undefined
                    ? currentMetrics.social_score > 70
                      ? "Excellent"
                      : currentMetrics.social_score > 50
                      ? "Bon"
                      : currentMetrics.social_score > 30
                      ? "Moyen"
                      : "Faible"
                    : "Non disponible"}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">
                  Score Gouvernance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">
                  {currentMetrics.governance_score !== undefined
                    ? currentMetrics.governance_score.toFixed(1)
                    : "N/A"}
                  /100
                </div>
                <p className="text-xs text-muted-foreground">
                  {currentMetrics.governance_score !== undefined
                    ? currentMetrics.governance_score > 70
                      ? "Excellent"
                      : currentMetrics.governance_score > 50
                      ? "Bon"
                      : currentMetrics.governance_score > 30
                      ? "Moyen"
                      : "Faible"
                    : "Non disponible"}
                </p>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList>
              <TabsTrigger value="overview">Vue d'ensemble</TabsTrigger>
              <TabsTrigger value="comparison">Comparaison</TabsTrigger>
              <TabsTrigger value="timeline">Évolution</TabsTrigger>
              <TabsTrigger value="quality">Qualité des données</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <div>
                      <CardTitle>Vue d'ensemble des scores ESG</CardTitle>
                      <CardDescription>
                        Répartition des scores ESG par catégorie
                      </CardDescription>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        handleAddToReport(
                          "esg-score-overview",
                          "Vue d'ensemble des scores ESG"
                        )
                      }
                    >
                      Ajouter au rapport
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <ESGScoreOverview
                      environmentScore={currentMetrics.environment_score}
                      socialScore={currentMetrics.social_score}
                      governanceScore={currentMetrics.governance_score}
                      overallScore={currentMetrics.overall_esg_score}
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
                        Nombre de métriques par catégorie ESG
                      </CardDescription>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        handleAddToReport(
                          "esg-category-breakdown",
                          "Répartition par catégorie"
                        )
                      }
                    >
                      Ajouter au rapport
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <ESGCategoryBreakdown
                      environmentCount={
                        Array.isArray(currentMetrics.environment_metrics)
                          ? currentMetrics.environment_metrics.length
                          : 0
                      }
                      socialCount={
                        Array.isArray(currentMetrics.social_metrics)
                          ? currentMetrics.social_metrics.length
                          : 0
                      }
                      governanceCount={
                        Array.isArray(currentMetrics.governance_metrics)
                          ? currentMetrics.governance_metrics.length
                          : 0
                      }
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="comparison" className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <div>
                      <CardTitle>Comparaison des scores ESG</CardTitle>
                      <CardDescription>
                        Comparaison des scores ESG avec les moyennes du secteur
                      </CardDescription>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        handleAddToReport(
                          "esg-score-comparison",
                          "Comparaison des scores ESG"
                        )
                      }
                    >
                      Ajouter au rapport
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <ESGScoreComparison
                      companyScores={{
                        environment: currentMetrics.environment_score,
                        social: currentMetrics.social_score,
                        governance: currentMetrics.governance_score,
                        overall: currentMetrics.overall_esg_score,
                      }}
                      industryAverages={{
                        environment: 65,
                        social: 60,
                        governance: 70,
                        overall: 65,
                      }}
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="timeline" className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <div>
                      <CardTitle>Évolution des scores ESG</CardTitle>
                      <CardDescription>
                        Évolution des scores ESG au fil du temps
                      </CardDescription>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        handleAddToReport(
                          "esg-score-timeline",
                          "Évolution des scores ESG"
                        )
                      }
                    >
                      Ajouter au rapport
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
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
                          environment: currentMetrics.environment_score,
                          social: currentMetrics.social_score,
                          governance: currentMetrics.governance_score,
                          overall: currentMetrics.overall_esg_score,
                        },
                      ]}
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="quality" className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <div>
                      <CardTitle>Qualité des données ESG</CardTitle>
                      <CardDescription>
                        Évaluation de la qualité et de la complétude des données
                        ESG
                      </CardDescription>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        handleAddToReport(
                          "esg-data-quality",
                          "Qualité des données ESG"
                        )
                      }
                    >
                      Ajouter au rapport
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <ESGDataQuality
                      qualityScore={currentMetrics.metadata.data_quality_score}
                      completenessScore={
                        currentMetrics.metadata.data_completeness
                      }
                      generatedAt={
                        new Date(currentMetrics.metadata.generated_at)
                      }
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

export default GeneralDashboard;
