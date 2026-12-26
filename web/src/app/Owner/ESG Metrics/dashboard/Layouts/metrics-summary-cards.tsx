import type React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface MetricsSummaryCardsProps {
  currentMetrics: any;
}

const MetricsSummaryCards: React.FC<MetricsSummaryCardsProps> = ({
  currentMetrics,
}) => {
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

  const formatScore = (score?: number) => {
    if (score === undefined || score === null) return "N/A";
    return score.toFixed(1);
  };

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium">
            Score ESG Global
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold">
            {formatScore(currentMetrics.overall_esg_score)}/100
          </div>
          <p className="text-xs text-muted-foreground">
            {getRatingText(currentMetrics.overall_esg_score)}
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
            {formatScore(currentMetrics.environment_score)}/100
          </div>
          <p className="text-xs text-muted-foreground">
            {getRatingText(currentMetrics.environment_score)}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium">Score Social</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold">
            {formatScore(currentMetrics.social_score)}/100
          </div>
          <p className="text-xs text-muted-foreground">
            {getRatingText(currentMetrics.social_score)}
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
            {formatScore(currentMetrics.governance_score)}/100
          </div>
          <p className="text-xs text-muted-foreground">
            {getRatingText(currentMetrics.governance_score)}
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default MetricsSummaryCards;
