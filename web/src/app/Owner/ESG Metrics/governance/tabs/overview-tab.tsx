"use client"

import type React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import GovernanceScoreOverview from "../Components/governance-score-overview"
import GovernanceCategoryBreakdown from "../Components/governance-category-breakdown"

interface OverviewTabProps {
  currentMetrics: any
  governances: any[]
  onAddToReport: (componentId: string, title: string) => void
}

const OverviewTab: React.FC<OverviewTabProps> = ({ currentMetrics, governances, onAddToReport }) => {
  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>Vue d'ensemble des scores de gouvernance</CardTitle>
              <CardDescription>Répartition des scores par catégorie de gouvernance</CardDescription>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onAddToReport("governance-score-overview", "Vue d'ensemble des scores de gouvernance")}
            >
              Ajouter au rapport
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <GovernanceScoreOverview governanceData={governances} overallScore={currentMetrics.governance_score} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>Répartition par catégorie</CardTitle>
              <CardDescription>Répartition des métriques par catégorie de gouvernance</CardDescription>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onAddToReport("governance-category-breakdown", "Répartition par catégorie de gouvernance")}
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
    </>
  )
}

export default OverviewTab
