import type React from "react"
import type { BaseModelMetrics } from "../../types/esg-metrics/base-model-metrics"
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { Card, CardContent } from "../ui/card"

interface ModelPerformanceMetricsProps {
  modelData: BaseModelMetrics
}

const ModelPerformanceMetrics: React.FC<ModelPerformanceMetricsProps> = ({ modelData }) => {
  // Prepare performance metrics data
  const performanceData = [
    {
      name: "R²",
      value: modelData.performance_metrics.R2 || 0,
      fill: "#10B981",
      description: "Coefficient de détermination (0-1, plus élevé est meilleur)",
    },
    {
      name: "RMSE",
      value: modelData.performance_metrics.RMSE || 0,
      fill: "#F59E0B",
      description: "Erreur quadratique moyenne (plus bas est meilleur)",
    },
    {
      name: "MAE",
      value: modelData.performance_metrics.MAE || 0,
      fill: "#EF4444",
      description: "Erreur absolue moyenne (plus bas est meilleur)",
    },
    {
      name: "MSE",
      value: modelData.performance_metrics.MSE || 0,
      fill: "#8B5CF6",
      description: "Erreur quadratique moyenne (plus bas est meilleur)",
    },
  ]

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardContent className="p-6">
          <h3 className="text-lg font-medium mb-4">Métriques de performance</h3>
          <div className="space-y-4">
            {performanceData.map((metric) => (
              <div key={metric.name}>
                <div className="flex justify-between items-center">
                  <span className="font-medium">{metric.name}</span>
                  <span className="text-lg font-bold">{metric.value.toFixed(4)}</span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">{metric.description}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart
          data={performanceData.filter((d) => d.name === "R²")}
          margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis domain={[0, 1]} />
          <Tooltip formatter={(value) => [value.toFixed(4), ""]} labelStyle={{ fontWeight: "bold" }} />
          <Legend />
          <Bar dataKey="value" name="Valeur" fill="#10B981" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export default ModelPerformanceMetrics
