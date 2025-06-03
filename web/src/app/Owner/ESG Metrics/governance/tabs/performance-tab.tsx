"use client"

import type React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import GovernancePerformanceMetrics from "../Components/governance-performance-metrics"

interface PerformanceTabProps {
  governances: any[]
  onAddToReport: (componentId: string, title: string) => void
}

const PerformanceTab: React.FC<PerformanceTabProps> = ({ governances, onAddToReport }) => {
  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <div>
            <CardTitle>Performance des modèles</CardTitle>
            <CardDescription>Métriques de performance des modèles de gouvernance</CardDescription>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onAddToReport("governance-performance-metrics", "Performance des modèles de gouvernance")}
          >
            Ajouter au rapport
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <GovernancePerformanceMetrics governanceData={governances} />
        </div>
      </CardContent>
    </Card>
  )
}

export default PerformanceTab
