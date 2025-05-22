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
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
  Area,
  AreaChart,
  ComposedChart,
} from "recharts";

interface ForecastChartProps {
  data: any;
  height?: number;
}

export const ForecastChart: React.FC<ForecastChartProps> = ({
  data,
  height = 400,
}) => {
  const [mounted, setMounted] = useState(false);
  const [chartType, setChartType] = useState("composed");
  const [showConfidence, setShowConfidence] = useState(true);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  // Préparer les données historiques récentes
  const recentHistoricalData = data.training_data.target.dates
    .slice(-3)
    .map((date: string, index: number) => ({
      date: new Date(date).getFullYear().toString(),
      value:
        data.training_data.target.values[
          data.training_data.target.values.length - 3 + index
        ],
    }));

  // Préparer les données de test
  const testData = data.test_data.actual.dates.map(
    (date: string, index: number) => ({
      date: new Date(date).getFullYear().toString(),
      actual: data.test_data.actual.values[index],
      predicted: data.test_data.predicted.values[index],
    })
  );

  // Préparer les données de prévision avec intervalles de confiance
  const forecastData = data.forecasts.dates.map(
    (date: string, index: number) => {
      const value = data.forecasts.values[index];
      // Simuler des intervalles de confiance (±5% pour l'exemple)
      const confidenceInterval = value * 0.05;
      return {
        date: new Date(date).getFullYear().toString(),
        value: value,
        lower: value - confidenceInterval,
        upper: value + confidenceInterval,
      };
    }
  );

  // Combiner les données pour l'affichage
  const combinedData = [
    ...recentHistoricalData.map((item: any) => ({
      date: item.date,
      historique: item.value,
    })),
    ...testData.map((item: any) => ({
      date: item.date,
      actuel: item.actual,
      prédit: item.predicted,
    })),
    ...forecastData.map((item: any) => ({
      date: item.date,
      prévision: item.value,
      lower: item.lower,
      upper: item.upper,
    })),
  ];

  return (
    <Card className="h-full">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div className="space-y-1">
          <CardTitle>
            Prévisions {forecastData[0]?.date}-
            {forecastData[forecastData.length - 1]?.date}
          </CardTitle>
          <CardDescription>
            Projection de {data.configuration.target_column}
          </CardDescription>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setChartType("composed")}
            className={`px-2 py-1 text-xs rounded ${
              chartType === "composed"
                ? "bg-primary text-primary-foreground"
                : "bg-secondary"
            }`}
          >
            Composé
          </button>
          <button
            onClick={() => setChartType("area")}
            className={`px-2 py-1 text-xs rounded ${
              chartType === "area"
                ? "bg-primary text-primary-foreground"
                : "bg-secondary"
            }`}
          >
            Aire
          </button>
          <button
            onClick={() => setShowConfidence(!showConfidence)}
            className={`px-2 py-1 text-xs rounded ${
              showConfidence
                ? "bg-green-500 text-white"
                : "bg-gray-200 dark:bg-gray-700"
            }`}
          >
            {showConfidence ? "Masquer IC" : "Afficher IC"}
          </button>
        </div>
      </CardHeader>
      <CardContent>
        <div style={{ height: `${height}px` }}>
          <ResponsiveContainer width="100%" height="100%">
            {chartType === "composed" ? (
              <ComposedChart
                data={combinedData}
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
                <ReferenceLine
                  x={testData[testData.length - 1]?.date}
                  stroke="#666"
                  strokeDasharray="3 3"
                  label={{ value: "Prévision", position: "top", fill: "#666" }}
                />

                <Line
                  type="monotone"
                  dataKey="historique"
                  stroke="#8884d8"
                  name="Historique"
                  strokeWidth={2}
                  dot={{ r: 3 }}
                />
                <Line
                  type="monotone"
                  dataKey="actuel"
                  stroke="#82ca9d"
                  name="Valeur Réelle"
                  strokeWidth={2}
                  dot={{ r: 3 }}
                />
                <Line
                  type="monotone"
                  dataKey="prédit"
                  stroke="#ff7300"
                  name="Valeur Prédite"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={{ r: 3 }}
                />
                <Line
                  type="monotone"
                  dataKey="prévision"
                  stroke="#ff0000"
                  name="Prévision"
                  strokeWidth={3}
                  dot={{ r: 4 }}
                />
                {showConfidence && (
                  <Area
                    type="monotone"
                    dataKey="upper"
                    stroke="transparent"
                    fill="#ff0000"
                    fillOpacity={0.1}
                    name="Intervalle de confiance (sup.)"
                  />
                )}
                {showConfidence && (
                  <Area
                    type="monotone"
                    dataKey="lower"
                    stroke="transparent"
                    fill="#ff0000"
                    fillOpacity={0.1}
                    name="Intervalle de confiance (inf.)"
                  />
                )}
              </ComposedChart>
            ) : (
              <AreaChart
                data={combinedData}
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
                <ReferenceLine
                  x={testData[testData.length - 1]?.date}
                  stroke="#666"
                  strokeDasharray="3 3"
                  label={{ value: "Prévision", position: "top", fill: "#666" }}
                />

                <Area
                  type="monotone"
                  dataKey="historique"
                  stroke="#8884d8"
                  fill="#8884d8"
                  fillOpacity={0.3}
                  name="Historique"
                  strokeWidth={2}
                  dot={{ r: 3 }}
                />
                <Area
                  type="monotone"
                  dataKey="actuel"
                  stroke="#82ca9d"
                  fill="#82ca9d"
                  fillOpacity={0.3}
                  name="Valeur Réelle"
                  strokeWidth={2}
                  dot={{ r: 3 }}
                />
                <Area
                  type="monotone"
                  dataKey="prédit"
                  stroke="#ff7300"
                  fill="#ff7300"
                  fillOpacity={0.1}
                  name="Valeur Prédite"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={{ r: 3 }}
                />
                <Area
                  type="monotone"
                  dataKey="prévision"
                  stroke="#ff0000"
                  fill="#ff0000"
                  fillOpacity={0.2}
                  name="Prévision"
                  strokeWidth={3}
                  dot={{ r: 4 }}
                />
                {showConfidence && (
                  <Area
                    type="monotone"
                    dataKey="upper"
                    stroke="transparent"
                    fill="#ff0000"
                    fillOpacity={0.1}
                    name="Intervalle de confiance (sup.)"
                  />
                )}
                {showConfidence && (
                  <Area
                    type="monotone"
                    dataKey="lower"
                    stroke="transparent"
                    fill="#ff0000"
                    fillOpacity={0.1}
                    name="Intervalle de confiance (inf.)"
                  />
                )}
              </AreaChart>
            )}
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};
