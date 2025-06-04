import type React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface MetricsSummaryCardsProps {
  currentMetrics: any;
  socials: any[];
}

const MetricsSummaryCards: React.FC<MetricsSummaryCardsProps> = ({
  currentMetrics,
  socials,
}) => {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium">Score Social</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold">
            {currentMetrics.social_score.toFixed(1)}/100
          </div>
          <p className="text-xs text-muted-foreground">
            {currentMetrics.social_score > 70
              ? "Excellent"
              : currentMetrics.social_score > 50
              ? "Bon"
              : currentMetrics.social_score > 30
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
          <div className="text-3xl font-bold">{socials.length}</div>
          <p className="text-xs text-muted-foreground">
            Métriques sociales suivies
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
              (socials.reduce(
                (acc, soc) => acc + (soc.performance_metrics.R2 ?? 0),
                0
              ) /
                socials.length) *
              100
            ).toFixed(1)}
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
