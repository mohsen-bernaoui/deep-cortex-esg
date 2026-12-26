import type React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface MetricsSummaryCardsProps {
  currentMetrics: any
  environments: any[]
}

const MetricsSummaryCards: React.FC<MetricsSummaryCardsProps> = ({ currentMetrics, environments }) => {
  // Helper function to safely format scores
  const formatScore = (score?: number) => {
    if (score === undefined || score === null) return "N/A"
    return `${score.toFixed(1)}/100`
  }

  // Helper function to get rating text
  const getRatingText = (score?: number) => {
    if (score === undefined || score === null) return "Non disponible"
    return score > 70 ? "Excellent" : score > 50 ? "Bon" : score > 30 ? "Moyen" : "Faible"
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium">Score Environnement</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold">{formatScore(currentMetrics.environment_score)}</div>
          <p className="text-xs text-muted-foreground">{getRatingText(currentMetrics.environment_score)}</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium">Nombre de Métriques</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold">{environments.length}</div>
          <p className="text-xs text-muted-foreground">Métriques environnementales suivies</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium">Précision Moyenne</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold">
            {environments.length > 0
              ? (
                  environments.reduce((acc, env) => acc + (env.performance_metrics?.R2 ?? 0), 0) / environments.length
                ).toFixed(1)
              : "0.0"}
            %
          </div>
          <p className="text-xs text-muted-foreground">R² moyen des modèles</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium">Dernière Mise à Jour</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-xl font-medium">
            {currentMetrics.updatedAt ? new Date(currentMetrics.updatedAt).toLocaleDateString("fr-FR") : "N/A"}
          </div>
          <p className="text-xs text-muted-foreground">
            {currentMetrics.updatedAt ? new Date(currentMetrics.updatedAt).toLocaleTimeString("fr-FR") : ""}
          </p>
        </CardContent>
      </Card>
    </div>
  )
}

export default MetricsSummaryCards
