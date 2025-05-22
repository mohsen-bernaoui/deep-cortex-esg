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
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Sector,
} from "recharts";

interface ModelWeightsChartProps {
  data: any;
  height?: number;
}

export const ModelWeightsChart: React.FC<ModelWeightsChartProps> = ({
  data,
  height = 400,
}) => {
  const [mounted, setMounted] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (
    !mounted ||
    !data ||
    !data.ensemble_details ||
    !data.ensemble_details.weights
  ) {
    return null;
  }

  // Préparer les données des poids des modèles
  const modelWeightsData = Object.entries(data.ensemble_details.weights).map(
    ([name, value]: [string, any]) => ({
      name,
      value,
    })
  );

  // Couleurs pour les modèles
  const modelColors: Record<string, string> = {
    ARIMA: "#8b5cf6", // violet
    SARIMAX: "#f59e0b", // orange
    LinearRegression: "#10b981", // vert
    ElasticNet: "#ec4899", // rose
  };

  const renderActiveShape = (props: any) => {
    const RADIAN = Math.PI / 180;
    const {
      cx,
      cy,
      midAngle,
      innerRadius,
      outerRadius,
      startAngle,
      endAngle,
      fill,
      payload,
      percent,
      value,
    } = props;
    const sin = Math.sin(-RADIAN * midAngle);
    const cos = Math.cos(-RADIAN * midAngle);
    const sx = cx + (outerRadius + 10) * cos;
    const sy = cy + (outerRadius + 10) * sin;
    const mx = cx + (outerRadius + 30) * cos;
    const my = cy + (outerRadius + 30) * sin;
    const ex = mx + (cos >= 0 ? 1 : -1) * 22;
    const ey = my;
    const textAnchor = cos >= 0 ? "start" : "end";

    return (
      <g>
        <Sector
          cx={cx}
          cy={cy}
          innerRadius={innerRadius}
          outerRadius={outerRadius}
          startAngle={startAngle}
          endAngle={endAngle}
          fill={fill}
        />
        <Sector
          cx={cx}
          cy={cy}
          startAngle={startAngle}
          endAngle={endAngle}
          innerRadius={outerRadius + 6}
          outerRadius={outerRadius + 10}
          fill={fill}
        />
        <path
          d={`M${sx},${sy}L${mx},${my}L${ex},${ey}`}
          stroke={fill}
          fill="none"
        />
        <circle cx={ex} cy={ey} r={2} fill={fill} stroke="none" />
        <text
          x={ex + (cos >= 0 ? 1 : -1) * 12}
          y={ey}
          textAnchor={textAnchor}
          fill="#333"
          fontSize={12}
        >{`${payload.name}`}</text>
        <text
          x={ex + (cos >= 0 ? 1 : -1) * 12}
          y={ey}
          dy={18}
          textAnchor={textAnchor}
          fill="#999"
          fontSize={12}
        >
          {`${(percent * 100).toFixed(2)}%`}
        </text>
      </g>
    );
  };

  const onPieEnter = (_: any, index: number) => {
    setActiveIndex(index);
  };

  return (
    <Card className="h-full">
      <CardHeader className="pb-2">
        <CardTitle>Poids des Modèles</CardTitle>
        <CardDescription>
          Contribution de chaque modèle dans l'ensemble
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div style={{ height: `${height}px` }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                activeIndex={activeIndex}
                activeShape={renderActiveShape}
                data={modelWeightsData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
                onMouseEnter={onPieEnter}
              >
                {modelWeightsData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={modelColors[entry.name] || "#666"}
                  />
                ))}
              </Pie>
              <Tooltip
                formatter={(value) => [`${(value * 100).toFixed(2)}%`, "Poids"]}
                contentStyle={{
                  backgroundColor: "rgba(255, 255, 255, 0.9)",
                  borderRadius: "6px",
                  boxShadow:
                    "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
                  border: "none",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-4 space-y-4">
          <div>
            <h4 className="text-sm font-medium">
              Caractéristiques des Modèles
            </h4>
            <ul className="mt-2 text-sm text-muted-foreground space-y-1">
              {Object.entries(data.models).map(
                ([modelKey, modelValue]: [string, any]) => (
                  <li key={modelKey}>
                    •{" "}
                    <span
                      className="font-medium"
                      style={{ color: modelColors[modelKey] || "#666" }}
                    >
                      {modelValue.name || modelKey}
                    </span>
                    :{" "}
                    {modelKey === "ARIMA" || modelKey === "SARIMAX"
                      ? "Modèle de série temporelle"
                      : modelKey === "LinearRegression"
                      ? "Modèle basé sur les caractéristiques"
                      : modelKey === "ElasticNet"
                      ? "Régression régularisée (L1 et L2)"
                      : "Modèle prédictif"}
                  </li>
                )
              )}
            </ul>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
