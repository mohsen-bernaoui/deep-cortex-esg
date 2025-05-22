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
  Cell,
} from "recharts";

interface FeatureImportanceChartProps {
  data: any;
  height?: number;
}

export const FeatureImportanceChart: React.FC<FeatureImportanceChartProps> = ({
  data,
  height = 400,
}) => {
  const [mounted, setMounted] = useState(false);
  const [sortBy, setSortBy] = useState("importance");

  useEffect(() => {
    setMounted(true);
  }, []);

  if (
    !mounted ||
    !data ||
    !data.training_data ||
    !data.training_data.feature_columns
  ) {
    return null;
  }

  // Simuler l'importance des caractéristiques (dans un cas réel, cela viendrait du modèle)
  const featureImportanceData = data.training_data.feature_columns
    .slice(0, 10) // Limiter aux 10 premières caractéristiques pour la lisibilité
    .map((feature: string, index: number) => {
      // Simuler une importance basée sur l'index (dans un cas réel, cela viendrait du modèle)
      const importance = Math.max(0.1, 1 - index * 0.08);

      // Déterminer la catégorie en fonction du nom de la caractéristique
      let category = "Autre";
      if (
        feature.toLowerCase().includes("emission") ||
        feature.toLowerCase().includes("co2") ||
        feature.toLowerCase().includes("ch4")
      ) {
        category = "Émissions";
      } else if (
        feature.toLowerCase().includes("energy") ||
        feature.toLowerCase().includes("électricité") ||
        feature.toLowerCase().includes("power")
      ) {
        category = "Énergie";
      } else if (
        feature.toLowerCase().includes("population") ||
        feature.toLowerCase().includes("urban")
      ) {
        category = "Démographie";
      } else if (
        feature.toLowerCase().includes("environment") ||
        feature.toLowerCase().includes("land") ||
        feature.toLowerCase().includes("water")
      ) {
        category = "Environnement";
      } else if (
        feature.toLowerCase().includes("gdp") ||
        feature.toLowerCase().includes("tax") ||
        feature.toLowerCase().includes("economic")
      ) {
        category = "Économie";
      }

      return {
        name: feature.length > 30 ? feature.substring(0, 30) + "..." : feature,
        importance,
        category,
      };
    });

  // Couleurs par catégorie
  const categoryColors: Record<string, string> = {
    Émissions: "#ef4444",
    Énergie: "#f59e0b",
    Démographie: "#3b82f6",
    Environnement: "#10b981",
    Économie: "#8b5cf6",
    Autre: "#6b7280",
  };

  // Tri des données
  const sortedData = [...featureImportanceData].sort((a, b) => {
    if (sortBy === "importance") {
      return b.importance - a.importance;
    } else if (sortBy === "category") {
      return a.category.localeCompare(b.category);
    } else {
      return a.name.localeCompare(b.name);
    }
  });

  return (
    <Card className="h-full">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div className="space-y-1">
          <CardTitle>Importance des Caractéristiques</CardTitle>
          <CardDescription>
            Variables les plus influentes dans le modèle
          </CardDescription>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setSortBy("importance")}
            className={`px-2 py-1 text-xs rounded ${
              sortBy === "importance"
                ? "bg-primary text-primary-foreground"
                : "bg-secondary"
            }`}
          >
            Importance
          </button>
          <button
            onClick={() => setSortBy("category")}
            className={`px-2 py-1 text-xs rounded ${
              sortBy === "category"
                ? "bg-primary text-primary-foreground"
                : "bg-secondary"
            }`}
          >
            Catégorie
          </button>
          <button
            onClick={() => setSortBy("name")}
            className={`px-2 py-1 text-xs rounded ${
              sortBy === "name"
                ? "bg-primary text-primary-foreground"
                : "bg-secondary"
            }`}
          >
            Nom
          </button>
        </div>
      </CardHeader>
      <CardContent>
        <div style={{ height: `${height}px` }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={sortedData}
              layout="vertical"
              margin={{ top: 5, right: 30, left: 150, bottom: 5 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                horizontal={true}
                vertical={false}
              />
              <XAxis
                type="number"
                domain={[0, 1]}
                tickFormatter={(value) => `${(value * 100).toFixed(0)}%`}
                tick={{ fill: "#6b7280" }}
              />
              <YAxis
                dataKey="name"
                type="category"
                tick={{ fill: "#6b7280" }}
                width={150}
              />
              <Tooltip
                formatter={(value) => [
                  `${(value * 100).toFixed(1)}%`,
                  "Importance",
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
              <Bar dataKey="importance" name="Importance Relative">
                {sortedData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={categoryColors[entry.category]}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 flex flex-wrap gap-2 justify-center">
          {Object.entries(categoryColors).map(([category, color]) => (
            <div key={category} className="flex items-center gap-1">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: color }}
              ></div>
              <span className="text-xs">{category}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
