

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { HistoricalTrends } from "@/components/charts/historical-trends"
import { ModelComparison } from "@/components/charts/model-comparison"
import { ForecastChart } from "@/components/charts/forecast-chart"
import { FeatureImportance } from "@/components/charts/feature-importance"
import { ModelWeights } from "@/components/charts/model-weights"
import { PredictionAccuracy } from "@/components/charts/prediction-accuracy"
import { PerformanceMetrics } from "@/components/charts/performance-metrics"
import { ForecastTable } from "@/components/tables/forecast-table"
import { ModelDetailsTable } from "@/components/tables/model-details-table"
import { FeatureCorrelation } from "@/components/charts/feature-correlation"
import { YearlyComparison } from "@/components/charts/yearly-comparison"
import { EmissionsChart } from "@/components/charts/emissions-chart"
import { EnergyDistribution } from "@/components/charts/energy-distribution"

export function DashboardTabs() {
  return (
    <Tabs defaultValue="apercu" className="space-y-4">
      <TabsList className="grid grid-cols-2 md:grid-cols-5 lg:w-[800px]">
        <TabsTrigger value="apercu">Aperçu</TabsTrigger>
        <TabsTrigger value="historique">Historique</TabsTrigger>
        <TabsTrigger value="modeles">Modèles</TabsTrigger>
        <TabsTrigger value="previsions">Prévisions</TabsTrigger>
        <TabsTrigger value="caracteristiques">Caractéristiques</TabsTrigger>
      </TabsList>

      <TabsContent value="apercu" className="space-y-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <HistoricalTrends />
          <ForecastChart />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <ModelWeights />
          <PerformanceMetrics />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <EnergyDistribution />
          <EmissionsChart />
          <YearlyComparison />
        </div>
      </TabsContent>

      <TabsContent value="historique" className="space-y-4">
        <div className="grid grid-cols-1 gap-4">
          <HistoricalTrends height={500} />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <YearlyComparison height={400} />
          <EnergyDistribution height={400} />
        </div>
      </TabsContent>

      <TabsContent value="modeles" className="space-y-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <ModelComparison />
          <ModelWeights height={400} />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <PredictionAccuracy />
          <PerformanceMetrics height={400} />
        </div>
        <ModelDetailsTable />
      </TabsContent>

      <TabsContent value="previsions" className="space-y-4">
        <div className="grid grid-cols-1 gap-4">
          <ForecastChart height={500} />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <ModelComparison showForecast={true} />
          <ForecastTable />
        </div>
      </TabsContent>

      <TabsContent value="caracteristiques" className="space-y-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <FeatureImportance />
          <FeatureCorrelation />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <EmissionsChart height={400} />
          <EnergyDistribution height={400} />
        </div>
      </TabsContent>
    </Tabs>
  )
}
