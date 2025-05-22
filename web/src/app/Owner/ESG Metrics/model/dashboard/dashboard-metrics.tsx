import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

export function DashboardMetrics() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Métriques Clés</CardTitle>
        <CardDescription>Indicateurs de performance et statistiques</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-sm font-medium">Erreur Moyenne Absolue (MAE)</p>
              <p className="text-xs text-muted-foreground">Période de test 2018-2023</p>
            </div>
            <span className="text-sm font-medium">0.12%</span>
          </div>
          <Progress value={12} className="h-2" />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-sm font-medium">Erreur Quadratique Moyenne (RMSE)</p>
              <p className="text-xs text-muted-foreground">Période de test 2018-2023</p>
            </div>
            <span className="text-sm font-medium">0.15%</span>
          </div>
          <Progress value={15} className="h-2" />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-sm font-medium">Coefficient de Détermination (R²)</p>
              <p className="text-xs text-muted-foreground">Qualité de l'ajustement</p>
            </div>
            <span className="text-sm font-medium">0.98</span>
          </div>
          <Progress value={98} className="h-2" />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-sm font-medium">Tendance Prévue</p>
              <p className="text-xs text-muted-foreground">Variation 2023-2028</p>
            </div>
            <span className="text-sm font-medium text-amber-600">-0.52%</span>
          </div>
          <Progress value={48} className="h-2 bg-amber-100" />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-sm font-medium">Stabilité du Modèle</p>
              <p className="text-xs text-muted-foreground">Variance des prévisions</p>
            </div>
            <span className="text-sm font-medium">0.95</span>
          </div>
          <Progress value={95} className="h-2" />
        </div>
      </CardContent>
    </Card>
  )
}
