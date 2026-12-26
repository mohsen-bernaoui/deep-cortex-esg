

import type React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import ESGDataQuality from "../Components/esg-data-quality"

interface QualityTabProps {
  currentMetrics: any
  onAddToReport: (componentId: string, title: string) => void
}

const QualityTab: React.FC<QualityTabProps> = ({ currentMetrics, onAddToReport }) => {
  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <div>
            <CardTitle>Qualité des données ESG</CardTitle>
            <CardDescription>Évaluation de la qualité et de la complétude des données ESG</CardDescription>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onAddToReport("esg-data-quality", "Qualité des données ESG")}
          >
            Ajouter au rapport
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <ESGDataQuality
            qualityScore={currentMetrics.metadata.data_quality_score}
            completenessScore={currentMetrics.metadata.data_completeness}
            generatedAt={new Date(currentMetrics.metadata.generated_at)}
          />
        </div>
      </CardContent>
    </Card>
  )
}

export default QualityTab
