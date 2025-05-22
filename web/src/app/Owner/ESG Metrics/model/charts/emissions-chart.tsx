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
  ComposedChart,
  Bar,
} from "recharts";

interface EmissionsChartProps {
  data: any;
  height?: number;
}

export const EmissionsChart: React.FC<EmissionsChartProps> = ({
  data,
  height = 400,
}) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || !data || !data.test_data) {
    return null;
  }

  // Simuler des données d'émissions (dans un cas réel, cela viendrait du modèle)
  const emissionsData = data.test_data.actual.dates.map(
    (date: string, index: number) => {
      const year = new Date(date).getFullYear().toString();
      const targetValue = data.test_data.actual.values[index];

      // Simuler des valeurs d'émissions CO2 et N2O
      const co2 = 3.8 + Math.random() * 0.5;
      const n2o = 0.14 + Math.random() * 0.03;

      return {
        year,
        co2,
        n2o,
        building: targetValue,
      };
    }
  );

  return (
    <Card className="h-full">
      <CardHeader className="pb-2">
        <CardTitle>Émissions et {data.configuration.target_column}</CardTitle>
        <CardDescription>
          Relation entre émissions et {data.configuration.target_column}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div style={{ height: `${height}px` }}>
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart
              data={emissionsData}
              margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#d1d5db" />
              <XAxis dataKey="year" tick={{ fill: "#6b7280" }} />
              <YAxis
                yAxisId="left"
                orientation="left"
                domain={[3, 5]}
                tick={{ fill: "#6b7280" }}
                label={{
                  value: "Émissions (Mt CO2e)",
                  angle: -90,
                  position: "insideLeft",
                }}
              />
              <YAxis
                yAxisId="right"
                orientation="right"
                domain={["auto", "auto"]}
                tick={{ fill: "#6b7280" }}
                label={{
                  value: data.configuration.target_column,
                  angle: 90,
                  position: "insideRight",
                }}
              />
              <Tooltip
                formatter={(value, name) => [
                  `${value.toFixed(2)}${name === "building" ? "" : " Mt CO2e"}`,
                  name === "co2"
                    ? "CO2"
                    : name === "n2o"
                    ? "N2O"
                    : data.configuration.target_column,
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

              <Bar
                yAxisId="left"
                dataKey="co2"
                name="CO2"
                fill="#ef4444"
                fillOpacity={0.6}
                radius={[4, 4, 0, 0]}
              />
              <Bar
                yAxisId="left"
                dataKey="n2o"
                name="N2O"
                fill="#f59e0b"
                fillOpacity={0.6}
                radius={[4, 4, 0, 0]}
              />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="building"
                name={data.configuration.target_column}
                stroke="#3b82f6"
                strokeWidth={3}
                dot={{ r: 4, fill: "#3b82f6" }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};
