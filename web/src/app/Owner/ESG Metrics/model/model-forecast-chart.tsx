"use client"

import type React from "react"
import { useState } from "react"
import type { BaseModelMetrics } from "../../types/esg-metrics/base-model-metrics"
import { Line, LineChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { Card, CardContent } from "../ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs"

interface ModelForecastChartProps {
  modelData: BaseModelMetrics
}

const ModelForecastChart: React.FC<ModelForecastChartProps> = ({ modelData }) => {
  const [selectedModel, setSelectedModel] = useState<string>("ensemble")

  // Combine historical and forecast data
  const historicalData = modelData.training_data.target.dates.map((date, index) => ({
    date,
    actual: modelData.training_data.target.values[index],
    ensemble: null,
    ...Object.fromEntries(Object.keys(modelData.models).map((model) => [model, null])),
  }))

  const testData = modelData.test_data.actual.dates.map((date, index) => ({
    date,
    actual: modelData.test_data.actual.values[index],
    ensemble: modelData.test_data.predicted.values[index],
    ...Object.fromEntries(
      Object.entries(modelData.models).map(([model, details]) => [model, details.test_predictions[index]]),
    ),
  }))

  const forecastData = modelData.forecasts.dates.map((date, index) => ({
    date,
    actual: null,
    ensemble: modelData.forecasts.values[index],
    ...Object.fromEntries(
      Object.entries(modelData.models).map(([model, details]) => [model, details.future_predictions[index]]),
    ),
  }))

  const combinedData = [...historicalData, ...testData, ...forecastData]

  const modelOptions = [
    { id: "ensemble", name: "Ensemble (Combiné)" },
    ...Object.keys(modelData.models).map((model) => ({
      id: model,
      name: `${modelData.models[model].name} (${modelData.models[model].type})`,
    })),
  ]

  return (
    <div className="space-y-4">
      <Tabs defaultValue="chart" className="w-full">
        <TabsList>
          <TabsTrigger value="chart">Graphique</TabsTrigger>
          <TabsTrigger value="models">Modèles</TabsTrigger>
        </TabsList>
        <TabsContent value="chart" className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {modelOptions.map((model) => (
              <button
                key={model.id}
                onClick={() => setSelectedModel(model.id)}
                className={`px-3 py-1 text-sm rounded-full ${
                  selectedModel === model.id
                    ? "bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100"
                    : "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200"
                }`}
              >
                {model.name}
              </button>
            ))}
          </div>

          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={combinedData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="date"
                tickFormatter={(value) => {
                  const date = new Date(value)
                  return date.toLocaleDateString("fr-FR", { year: "2-digit", month: "numeric" })
                }}
              />
              <YAxis />
              <Tooltip
                labelFormatter={(value) => {
                  const date = new Date(value)
                  return date.toLocaleDateString("fr-FR", { year: "numeric", month: "long", day: "numeric" })
                }}
                formatter={(value) => [value !== null ? value.toFixed(2) : "N/A", ""]}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="actual"
                name="Valeurs réelles"
                stroke="#3B82F6"
                dot={{ r: 1 }}
                activeDot={{ r: 5 }}
                strokeWidth={2}
                connectNulls
              />
              <Line
                type="monotone"
                dataKey={selectedModel}
                name={modelOptions.find((m) => m.id === selectedModel)?.name || "Prévisions"}
                stroke="#F59E0B"
                dot={{ r: 1 }}
                activeDot={{ r: 5 }}
                strokeWidth={2}
                strokeDasharray="5 5"
                connectNulls
              />
            </LineChart>
          </ResponsiveContainer>
        </TabsContent>

        <TabsContent value="models">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {modelOptions.map((model) => (
              <Card key={model.id} className={model.id === "ensemble" ? "border-green-500" : ""}>
                <CardContent className="p-4">
                  <h4 className="font-medium">{model.name}</h4>
                  {model.id === "ensemble" && (
                    <div className="mt-2 text-xs text-muted-foreground">Combinaison pondérée de tous les modèles</div>
                  )}
                  {model.id !== "ensemble" && (
                    <div className="mt-2 space-y-2">
                      <div className="text-xs">
                        <span className="text-muted-foreground">Type: </span>
                        {modelData.models[model.id].type}
                      </div>
                      <div className="text-xs">
                        <span className="text-muted-foreground">Paramètres: </span>
                        {Object.entries(modelData.models[model.id].parameters)
                          .map(([key, value]) => `${key}: ${value}`)
                          .join(", ")}
                      </div>
                      {model.id !== "ensemble" && modelData.ensemble_details.weights[model.id] && (
                        <div className="text-xs">
                          <span className="text-muted-foreground">Poids dans l'ensemble: </span>
                          {(modelData.ensemble_details.weights[model.id] * 100).toFixed(1)}%
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default ModelForecastChart
