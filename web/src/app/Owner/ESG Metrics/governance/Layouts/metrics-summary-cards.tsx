import type React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface MetricsSummaryCardsProps {
  currentMetrics: any;
  governances: any[];
}

const MetricsSummaryCards: React.FC<MetricsSummaryCardsProps> = ({
  currentMetrics,
  governances,
}) => {
  const formatScore = (score?: number) => {
    if (score === undefined || score === null) return "N/A";
    return `${score.toFixed(1)}/100`;
  };

  const getRatingText = (score?: number) => {
    if (score === undefined || score === null) return "Non disponible";
    return score > 70 ? "Excellent" : score > 50 ? "Bon" : score > 30 ? "Moyen" : "Faible";
  };

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium">
            Score Gouvernance
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold">
            {formatScore(currentMetrics?.governance_score)}
          </div>
          <p className="text-xs text-muted-foreground">
            {getRatingText(currentMetrics?.governance_score)}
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
            {governances.length > 0
              ? (
                  (governances.reduce(
                    (acc, gov) => acc + (gov.performance_metrics?.R2 ?? 0),
                    0
                  ) /
                    governances.length) *
                  100
                ).toFixed(1)
              : "0.0"}
            %
          </div>
          <p className="text-xs text-muted-foreground">R² moyen des modèles</p>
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
  );
};

export default MetricsSummaryCards;
