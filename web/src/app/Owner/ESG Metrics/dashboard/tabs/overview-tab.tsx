

import type React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import ESGScoreOverview from "../Components/esg-score-overview"
import ESGCategoryBreakdown from "../Components/esg-category-breakdown"

interface OverviewTabProps {
  currentMetrics: any
  onAddToReport: (componentId: string, title: string) => void
}

const OverviewTab: React.FC<OverviewTabProps> = ({ currentMetrics, onAddToReport }) => {
  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>Vue d'ensemble des scores ESG</CardTitle>
              <CardDescription>Répartition des scores ESG par catégorie</CardDescription>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onAddToReport("esg-score-overview", "Vue d'ensemble des scores ESG")}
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
              <CardDescription>Nombre de métriques par catégorie ESG</CardDescription>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onAddToReport("esg-category-breakdown", "Répartition par catégorie")}
            >
              Ajouter au rapport
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ESGCategoryBreakdown
              environmentCount={
                Array.isArray(currentMetrics.environment_metrics) ? currentMetrics.environment_metrics.length : 0
              }
              socialCount={Array.isArray(currentMetrics.social_metrics) ? currentMetrics.social_metrics.length : 0}
              governanceCount={
                Array.isArray(currentMetrics.governance_metrics) ? currentMetrics.governance_metrics.length : 0
              }
            />
          </div>
        </CardContent>
      </Card>
    </>
  )
}

export default OverviewTab
