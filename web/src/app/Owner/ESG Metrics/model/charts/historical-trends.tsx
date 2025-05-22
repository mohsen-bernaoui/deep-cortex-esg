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
  Area,
  AreaChart,
  ReferenceLine,
} from "recharts";

interface HistoricalTrendsChartProps {
  data: any;
  height?: number;
}

export const HistoricalTrendsChart: React.FC<HistoricalTrendsChartProps> = ({
  data,
  height = 400,
}) => {
  const [mounted, setMounted] = useState(false);
  const [chartType, setChartType] = useState("line");

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  // Préparer les données historiques
  const historicalData = data.training_data.target.dates.map(
    (date: string, index: number) => ({
      date: new Date(date).getFullYear().toString(),
      value: data.training_data.target.values[index],
    })
  );

  // Préparer les données de test
  const testData = data.test_data.actual.dates.map(
    (date: string, index: number) => ({
      date: new Date(date).getFullYear().toString(),
      actual: data.test_data.actual.values[index],
      predicted: data.test_data.predicted.values[index],
    })
  );

  // Combiner les données
  const combinedData = [
    ...historicalData.map((item: any) => ({
      date: item.date,
      historique: item.value,
    })),
    ...testData.map((item: any) => ({
      date: item.date,
      actuel: item.actual,
      prédit: item.predicted,
    })),
  ];

  // Calculer la moyenne
  const averageValue =
    historicalData.reduce((sum: number, item: any) => sum + item.value, 0) /
    historicalData.length;

  return (
    <Card className="h-full">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div className="space-y-1">
          <CardTitle>
            Évolution Historique ({historicalData[0]?.date}-
            {testData[testData.length - 1]?.date})
          </CardTitle>
          <CardDescription>{data.configuration.target_column}</CardDescription>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setChartType("line")}
            className={`px-2 py-1 text-xs rounded ${
              chartType === "line"
                ? "bg-primary text-primary-foreground"
                : "bg-secondary"
            }`}
          >
            Ligne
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
        </div>
      </CardHeader>
      <CardContent>
        <div style={{ height: `${height}px` }}>
          <ResponsiveContainer width="100%" height="100%">
            {chartType === "line" ? (
              <LineChart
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
                  y={averageValue}
                  stroke="#ff7300"
                  strokeDasharray="3 3"
                  label={{
                    value: `Moyenne: ${averageValue.toFixed(2)}`,
                    position: "insideBottomRight",
                    fill: "#ff7300",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="historique"
                  stroke="#8884d8"
                  name="Historique"
                  strokeWidth={2}
                  dot={{ r: 2 }}
                  activeDot={{
                    r: 6,
                    stroke: "#8884d8",
                    strokeWidth: 2,
                    fill: "#fff",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="actuel"
                  stroke="#82ca9d"
                  name="Valeur Réelle"
                  strokeWidth={2}
                  dot={{ r: 3 }}
                  activeDot={{
                    r: 6,
                    stroke: "#82ca9d",
                    strokeWidth: 2,
                    fill: "#fff",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="prédit"
                  stroke="#ff0000"
                  name="Valeur Prédite"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={{ r: 3 }}
                />
              </LineChart>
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
                  y={averageValue}
                  stroke="#ff7300"
                  strokeDasharray="3 3"
                  label={{
                    value: `Moyenne: ${averageValue.toFixed(2)}`,
                    position: "insideBottomRight",
                    fill: "#ff7300",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="historique"
                  stroke="#8884d8"
                  fill="#8884d8"
                  fillOpacity={0.3}
                  name="Historique"
                  strokeWidth={2}
                  dot={{ r: 2 }}
                  activeDot={{
                    r: 6,
                    stroke: "#8884d8",
                    strokeWidth: 2,
                    fill: "#fff",
                  }}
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
                  activeDot={{
                    r: 6,
                    stroke: "#82ca9d",
                    strokeWidth: 2,
                    fill: "#fff",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="prédit"
                  stroke="#ff0000"
                  fill="#ff0000"
                  fillOpacity={0.1}
                  name="Valeur Prédite"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={{ r: 3 }}
                />
              </AreaChart>
            )}
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};
