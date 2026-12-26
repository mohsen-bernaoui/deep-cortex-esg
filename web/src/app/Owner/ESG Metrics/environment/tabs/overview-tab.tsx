import type React from "react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import EnvironmentScoreOverview from "../Components/environment-score-overview";
import EnvironmentCategoryBreakdown from "../Components/environment-category-breakdown";

interface OverviewTabProps {
  currentMetrics: any;
  environments: any[];
  onAddToReport: (componentId: string, title: string) => void;
}

const OverviewTab: React.FC<OverviewTabProps> = ({
  currentMetrics,
  environments,
  onAddToReport,
}) => {
  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>Vue d'ensemble des scores environnementaux</CardTitle>
              <CardDescription>
                Répartition des scores par catégorie environnementale
              </CardDescription>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                onAddToReport(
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
                onAddToReport(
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
            <EnvironmentCategoryBreakdown environmentData={environments} />
          </div>
        </CardContent>
      </Card>
    </>
  );
};

export default OverviewTab;
