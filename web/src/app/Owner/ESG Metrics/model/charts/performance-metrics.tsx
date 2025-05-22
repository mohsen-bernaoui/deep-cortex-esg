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
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  Legend,
} from "recharts";

interface PerformanceMetricsChartProps {
  data: any;
  height?: number;
}

export const PerformanceMetricsChart: React.FC<
  PerformanceMetricsChartProps
> = ({ data, height = 400 }) => {
  const [mounted, setMounted] = useState(false);
  const [showModels, setShowModels] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setMounted(true);
    // Initialiser l'état des modèles à afficher
    if (data && data.models) {
      const initialState: Record<string, boolean> = {
        ensemble: true,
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

  // Simuler les données de performance pour chaque modèle
  const performanceData = [
    {
      metric: "R²",
      ensemble: data.performance_metrics.R2,
      ...Object.fromEntries(
        Object.keys(data.models).map((modelKey) => [
          modelKey,
          Math.max(
            0,
            data.performance_metrics.R2 * (0.9 + Math.random() * 0.2)
          ),
        ])
      ),
    },
    {
      metric: "MAE",
      ensemble: Math.min(1, data.performance_metrics.MAE / 100),
      ...Object.fromEntries(
        Object.keys(data.models).map((modelKey) => [
          modelKey,
          Math.min(
            1,
            (data.performance_metrics.MAE / 100) * (0.9 + Math.random() * 0.3)
          ),
        ])
      ),
    },
    {
      metric: "RMSE",
      ensemble: Math.min(1, data.performance_metrics.RMSE / 100),
      ...Object.fromEntries(
        Object.keys(data.models).map((modelKey) => [
          modelKey,
          Math.min(
            1,
            (data.performance_metrics.RMSE / 100) * (0.9 + Math.random() * 0.3)
          ),
        ])
      ),
    },
    {
      metric: "Précision",
      ensemble: 0.93,
      ...Object.fromEntries(
        Object.keys(data.models).map((modelKey) => [
          modelKey,
          0.8 + Math.random() * 0.15,
        ])
      ),
    },
    {
      metric: "Stabilité",
      ensemble: 0.94,
      ...Object.fromEntries(
        Object.keys(data.models).map((modelKey) => [
          modelKey,
          0.8 + Math.random() * 0.15,
        ])
      ),
    },
  ];

  // Couleurs pour les modèles
  const modelColors: Record<string, string> = {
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
          <CardTitle>Métriques de Performance</CardTitle>
          <CardDescription>
            Comparaison des performances des modèles
          </CardDescription>
        </div>
        <div className="flex flex-wrap gap-1">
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
        </div>
      </CardHeader>
      <CardContent>
        <div style={{ height: `${height}px` }}>
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart
              cx="50%"
              cy="50%"
              outerRadius="80%"
              data={performanceData}
            >
              <PolarGrid stroke="#d1d5db" />
              <PolarAngleAxis dataKey="metric" tick={{ fill: "#6b7280" }} />
              <PolarRadiusAxis
                angle={90}
                domain={[0, 1]}
                tick={{ fill: "#6b7280" }}
              />

              {showModels.ensemble && (
                <Radar
                  name="Ensemble"
                  dataKey="ensemble"
                  stroke={modelColors.ensemble}
                  fill={modelColors.ensemble}
                  fillOpacity={0.3}
                />
              )}

              {Object.keys(data.models).map(
                (modelKey) =>
                  showModels[modelKey] && (
                    <Radar
                      key={modelKey}
                      name={data.models[modelKey].name || modelKey}
                      dataKey={modelKey}
                      stroke={modelColors[modelKey] || "#666"}
                      fill={modelColors[modelKey] || "#666"}
                      fillOpacity={0.3}
                    />
                  )
              )}

              <Legend />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};
