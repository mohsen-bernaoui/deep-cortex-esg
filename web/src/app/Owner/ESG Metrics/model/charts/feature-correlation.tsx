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
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ZAxis,
} from "recharts";

interface FeatureCorrelationChartProps {
  data: any;
  height?: number;
}

export const FeatureCorrelationChart: React.FC<
  FeatureCorrelationChartProps
> = ({ data, height = 400 }) => {
  const [mounted, setMounted] = useState(false);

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

  // Simuler les données de corrélation des caractéristiques
  const correlationData = data.training_data.feature_columns
    .slice(0, 10) // Limiter aux 10 premières caractéristiques pour la lisibilité
    .map((feature: string, index: number) => {
      // Simuler une importance basée sur l'index (dans un cas réel, cela viendrait du modèle)
      const importance = Math.max(0.1, 1 - index * 0.08);
      // Simuler une corrélation (dans un cas réel, cela viendrait du modèle)
      const correlation = Math.random() * 2 - 1; // Entre -1 et 1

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
      feature: feature.length > 30 ? feature.substring(0, 30) + "..." : feature,
      correlation: Number(correlation), 
      importance: Number(importance),  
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

  return (
    <Card className="h-full">
      <CardHeader className="pb-2">
        <CardTitle>Corrélation vs Importance</CardTitle>
        <CardDescription>
          Relation entre corrélation et importance des caractéristiques
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div style={{ height: `${height}px` }}>
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#d1d5db" />
              <XAxis
                type="number"
                dataKey="correlation"
                name="Corrélation"
                domain={[-1, 1]}
                label={{ value: "Corrélation", position: "bottom", offset: 0 }}
                tick={{ fill: "#6b7280" }}
              />
              <YAxis
                type="number"
                dataKey="importance"
                name="Importance"
                domain={[0, 1]}
                label={{ value: "Importance", angle: -90, position: "left" }}
                tick={{ fill: "#6b7280" }}
              />
              <ZAxis dataKey="feature" name="Caractéristique" />
              <Tooltip
                cursor={{ strokeDasharray: "3 3" }}
                formatter={(value, name) => [
                  `${
                    name === "Corrélation" ? (value > 0 ? "+" : "") : ""
                  }${value.toFixed(2)}${name === "Importance" ? "%" : ""}`,
                  name,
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
              {Object.entries(categoryColors).map(([category, color]) => (
                <Scatter
                  key={category}
                  name={category}
                  data={correlationData.filter(
                    (item) => item.category === category
                  )}
                  fill={color}
                  shape="circle"
                />
              ))}
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};
