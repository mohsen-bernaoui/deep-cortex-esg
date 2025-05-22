"use client";

import type React from "react";
import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";

interface ModelComparisonChartProps {
  data: any;
  height?: number;
  showForecast?: boolean;
}

export const ModelComparisonChart: React.FC<ModelComparisonChartProps> = ({
  data,
  height = 400,
  showForecast = false,
}) => {
  const [mounted, setMounted] = useState(false);
  const [showModels, setShowModels] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setMounted(true);
    // Initialiser l'état des modèles à afficher
    if (data && data.models) {
      const initialState: Record<string, boolean> = {
        actual: true,
      };
      Object.keys(data.models).forEach((modelKey) => {
        initialState[modelKey] = true;
      });
      setShowModels(initialState);
    }
  }, [data]);

  if (!mounted || !data || !data.models) {
    return null;
  }

  // Préparer les données de test
  const testData = data.test_data.actual.dates.map(
    (date: string, index: number) => {
      const item: Record<string, any> = {
        date: new Date(date).getFullYear().toString(),
        actual: data.test_data.actual.values[index],
      };

      // Ajouter les prédictions de chaque modèle
      Object.entries(data.models).forEach(
        ([modelKey, modelValue]: [string, any]) => {
          if (
            modelValue.test_predictions &&
            modelValue.test_predictions[index] !== undefined
          ) {
            item[modelKey] = modelValue.test_predictions[index];
          }
        }
      );

      // Ajouter la prédiction de l'ensemble
      item.ensemble = data.test_data.predicted.values[index];

      return item;
    }
  );

  // Préparer les données de prévision
  const forecastData = data.forecasts.dates.map(
    (date: string, index: number) => {
      const item: Record<string, any> = {
        date: new Date(date).getFullYear().toString(),
      };

      // Ajouter les prévisions de chaque modèle
      Object.entries(data.models).forEach(
        ([modelKey, modelValue]: [string, any]) => {
          if (
            modelValue.future_predictions &&
            modelValue.future_predictions[index] !== undefined
          ) {
            item[modelKey] = modelValue.future_predictions[index];
          }
        }
      );

      // Ajouter la prévision de l'ensemble
      item.ensemble = data.forecasts.values[index];

      return item;
    }
  );

  // Combiner les données pour l'affichage
  const chartData = showForecast
    ? [...testData.slice(-2), ...forecastData]
    : testData;

  // Couleurs pour les modèles
  const modelColors: Record<string, string> = {
    actual: "#3b82f6", // bleu
    ensemble: "#ef4444", // rouge
    ARIMA: "#8b5cf6", // violet
    SARIMAX: "#f59e0b", // orange
    LinearRegression: "#10b981", // vert
    ElasticNet: "#ec4899", // rose
  };

  return (
    <Card className="h-full">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div className="space-y-1">
          <CardTitle>
            {showForecast ? "Prévisions par Modèle" : "Comparaison des Modèles"}
          </CardTitle>
          <CardDescription>
            {showForecast
              ? `Prévisions ${forecastData[0]?.date}-${
                  forecastData[forecastData.length - 1]?.date
                }`
              : `Performance des modèles (${testData[0]?.date}-${
                  testData[testData.length - 1]?.date
                })`}
          </CardDescription>
        </div>
        <div className="flex flex-wrap gap-1">
          <button
            onClick={() =>
              setShowModels({ ...showModels, actual: !showModels.actual })
            }
            className={`px-2 py-1 text-xs rounded ${
              showModels.actual
                ? "bg-blue-500 text-white"
                : "bg-gray-200 dark:bg-gray-700"
            }`}
          >
            Réel
          </button>
          {Object.keys(data.models).map((modelKey) => (
            <button
              key={modelKey}
              onClick={() =>
                setShowModels({
                  ...showModels,
                  [modelKey]: !showModels[modelKey],
                })
              }
              className={`px-2 py-1 text-xs rounded ${
                showModels[modelKey]
                  ? `bg-${modelColors[modelKey]} text-white`
                  : "bg-gray-200 dark:bg-gray-700"
              }`}
              style={{
                backgroundColor: showModels[modelKey]
                  ? modelColors[modelKey]
                  : undefined,
              }}
            >
              {modelKey}
            </button>
          ))}
          <button
            onClick={() =>
              setShowModels({ ...showModels, ensemble: !showModels.ensemble })
            }
            className={`px-2 py-1 text-xs rounded ${
              showModels.ensemble
                ? "bg-red-500 text-white"
                : "bg-gray-200 dark:bg-gray-700"
            }`}
          >
            Ensemble
          </button>
        </div>
      </CardHeader>
      <CardContent>
        <div style={{ height: `${height}px` }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={chartData}
              margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#d1d5db" />
              <XAxis
                dataKey="date"
                tick={{ fill: "#6b7280" }}
                tickLine={{ stroke: "#d1d5db" }}
                axisLine={{ stroke: "#d1d5db" }}
              />
              <YAxis
                domain={["auto", "auto"]}
                tick={{ fill: "#6b7280" }}
                tickLine={{ stroke: "#d1d5db" }}
                axisLine={{ stroke: "#d1d5db" }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "rgba(255, 255, 255, 0.9)",
                  borderRadius: "6px",
                  boxShadow:
                    "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
                  border: "none",
                }}
                formatter={(value) => [`${value.toFixed(2)}`, ""]}
                labelFormatter={(label) => `Année: ${label}`}
              />
              <Legend verticalAlign="top" height={36} />
              {showForecast && (
                <ReferenceLine
                  x={testData[testData.length - 1]?.date}
                  stroke="#666"
                  strokeDasharray="3 3"
                  label={{ value: "Prévision", position: "top", fill: "#666" }}
                />
              )}

              {showModels.actual && (
                <Line
                  type="monotone"
                  dataKey="actual"
                  stroke={modelColors.actual}
                  name="Valeur Réelle"
                  strokeWidth={3}
                  dot={{ r: 4, fill: modelColors.actual }}
                  activeDot={{
                    r: 6,
                    stroke: modelColors.actual,
                    strokeWidth: 2,
                    fill: "#fff",
                  }}
                />
              )}

              {Object.keys(data.models).map(
                (modelKey) =>
                  showModels[modelKey] && (
                    <Line
                      key={modelKey}
                      type="monotone"
                      dataKey={modelKey}
                      stroke={modelColors[modelKey] || "#666"}
                      name={data.models[modelKey].name || modelKey}
                      strokeWidth={2}
                      strokeDasharray={showForecast ? "3 3" : undefined}
                      dot={{ r: 3, fill: modelColors[modelKey] || "#666" }}
                    />
                  )
              )}

              {showModels.ensemble && (
                <Line
                  type="monotone"
                  dataKey="ensemble"
                  stroke={modelColors.ensemble}
                  name="Ensemble"
                  strokeWidth={3}
                  strokeDasharray={showForecast ? "3 3" : undefined}
                  dot={{ r: 3, fill: modelColors.ensemble }}
                />
              )}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};
