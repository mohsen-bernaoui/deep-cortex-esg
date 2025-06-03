"use client"

import type React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import GovernanceForecastChart from "../Components/governance-forecast-chart"
import GovernanceMetricCards from "../Layouts/governance-metric-cards"

interface ForecastsTabProps {
  governances: any[]
  onAddToReport: (componentId: string, title: string) => void
}

const ForecastsTab: React.FC<ForecastsTabProps> = ({ governances, onAddToReport }) => {
  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>Prévisions de gouvernance</CardTitle>
              <CardDescription>Prévisions des métriques de gouvernance</CardDescription>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onAddToReport("governance-forecast-chart", "Prévisions de gouvernance")}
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

      <GovernanceMetricCards governances={governances} />
    </>
  )
}

export default ForecastsTab
