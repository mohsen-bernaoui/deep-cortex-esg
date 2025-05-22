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
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
  Cell,
} from "recharts";

interface YearlyComparisonChartProps {
  data: any;
  height?: number;
}

export const YearlyComparisonChart: React.FC<YearlyComparisonChartProps> = ({
  data,
  height = 400,
}) => {
  const [mounted, setMounted] = useState(false);
  const [showMetric, setShowMetric] = useState("value");

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || !data || !data.test_data) {
    return null;
  }

  // Préparer les données annuelles
  const yearlyData = data.test_data.actual.dates.map(
    (date: string, index: number) => ({
      year: new Date(date).getFullYear().toString(),
      value: data.test_data.actual.values[index],
    })
  );

  // Calcul des variations annuelles
  const yearlyDataWithChange = yearlyData.map((item, index) => {
    if (index === 0) {
      return { ...item, change: 0 };
    }
    const previousValue = yearlyData[index - 1].value;
    const change = ((item.value - previousValue) / previousValue) * 100;
    return { ...item, change };
  });

  const averageValue =
    yearlyData.reduce((sum, item) => sum + item.value, 0) / yearlyData.length;

  return (
    <Card className="h-full">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div className="space-y-1">
          <CardTitle>Comparaison Annuelle</CardTitle>
          <CardDescription>
            Évolution de {data.configuration.target_column} par année (
            {yearlyData[0]?.year}-{yearlyData[yearlyData.length - 1]?.year})
          </CardDescription>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setShowMetric("value")}
            className={`px-2 py-1 text-xs rounded ${
              showMetric === "value"
                ? "bg-primary text-primary-foreground"
                : "bg-secondary"
            }`}
          >
            Valeur
          </button>
          <button
            onClick={() => setShowMetric("change")}
            className={`px-2 py-1 text-xs rounded ${
              showMetric === "change"
                ? "bg-primary text-primary-foreground"
                : "bg-secondary"
            }`}
          >
            Variation
          </button>
        </div>
      </CardHeader>
      <CardContent>
        <div style={{ height: `${height}px` }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={yearlyDataWithChange}
              margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#d1d5db" />
              <XAxis dataKey="year" tick={{ fill: "#6b7280" }} />
              <YAxis
                domain={showMetric === "value" ? ["auto", "auto"] : [-20, 20]}
                tick={{ fill: "#6b7280" }}
                tickFormatter={
                  showMetric === "change"
                    ? (value) => `${value.toFixed(1)}%`
                    : (value) => `${value.toFixed(1)}`
                }
              />
              <Tooltip
                formatter={(value) => [
                  `${
                    showMetric === "change" ? (value > 0 ? "+" : "") : ""
                  }${value.toFixed(2)}${showMetric === "change" ? "%" : ""}`,
                  showMetric === "change" ? "Variation" : "Valeur",
                ]}
                contentStyle={{
                  backgroundColor: "rgba(255, 255, 255, 0.9)",
                  borderRadius: "6px",
                  boxShadow:
                    "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
                  border: "none",
                }}
              />
              <Legend />
              {showMetric === "value" && (
                <ReferenceLine
                  y={averageValue}
                  stroke="#ff7300"
                  strokeDasharray="3 3"
                  label={{
                    value: `Moyenne: ${averageValue.toFixed(2)}`,
                    position: "right",
                    fill: "#ff7300",
                  }}
                />
              )}
              {showMetric === "change" && (
                <ReferenceLine y={0} stroke="#666" strokeDasharray="3 3" />
              )}

              <Bar
                dataKey={showMetric}
                name={
                  showMetric === "value"
                    ? data.configuration.target_column
                    : "Variation annuelle"
                }
                fill={showMetric === "value" ? "#3b82f6" : "#10b981"}
                radius={[4, 4, 0, 0]}
              >
                {showMetric === "change" &&
                  yearlyDataWithChange.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={entry.change > 0 ? "#10b981" : "#ef4444"}
                    />
                  ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};
