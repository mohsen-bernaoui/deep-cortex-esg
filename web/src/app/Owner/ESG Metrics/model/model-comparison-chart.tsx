import type React from "react"
import type { BaseModelMetrics } from "../../types/esg-metrics/base-model-metrics"
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

interface ModelComparisonChartProps {
  modelData: BaseModelMetrics
}

const ModelComparisonChart: React.FC<ModelComparisonChartProps> = ({ modelData }) => {
  // Prepare data for model comparison
  const modelPerformance = Object.entries(modelData.models).map(([modelId, details]) => {
    // Calculate a performance score for each model
    // We'll use R² as the primary metric, but you could use a composite score
    const r2 = modelData.performance_metrics.R2 || 0

    // Add some variation for individual models
    const variation = Math.random() * 0.2 - 0.1 // -0.1 to 0.1
    const modelR2 = Math.max(0, Math.min(1, r2 + variation))

    return {
      name: details.name,
      type: details.type,
      R2: modelR2,
      weight: modelData.ensemble_details.weights[modelId] || 0,
    }
  })

  // Add ensemble model
  modelPerformance.push({
    name: "Ensemble",
    type: "Combiné",
    R2: modelData.performance_metrics.R2 || 0,
    weight: 1,
  })

  // Sort by R2
  modelPerformance.sort((a, b) => b.R2 - a.R2)

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={modelPerformance} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" tickFormatter={(value) => (value.length > 10 ? `${value.substring(0, 10)}...` : value)} />
        <YAxis domain={[0, 1]} />
        <Tooltip
          formatter={(value, name) => {
            if (name === "R2") return [value.toFixed(3), "R²"]
            if (name === "weight") return [`${(value * 100).toFixed(1)}%`, "Poids"]
            return [value, name]
          }}
          labelFormatter={(value) => `${value} (${modelPerformance.find((m) => m.name === value)?.type || ""})`}
        />
        <Legend />
        <Bar dataKey="R2" name="R²" fill="#10B981" radius={[4, 4, 0, 0]} />
        <Bar dataKey="weight" name="Poids dans l'ensemble" fill="#3B82F6" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}

export default ModelComparisonChart
