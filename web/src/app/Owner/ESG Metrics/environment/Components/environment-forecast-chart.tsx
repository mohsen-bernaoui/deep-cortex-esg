"use client";

import React from "react";
import type { Environment } from "@/Types/ESG Metrics/Environment/Environment";
import {
  Line,
  CartesianGrid,
  ResponsiveContainer,
  XAxis,
  YAxis,
  ReferenceLine,
  Area,
  AreaChart,
} from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

interface EnvironmentForecastChartProps {
  environmentData: Environment;
}

const EnvironmentForecastChart: React.FC<EnvironmentForecastChartProps> = ({
  environmentData,
}) => {
  // Combine historical and forecast data
  const historicalData = environmentData.training_data.target.dates.map(
    (date, index) => ({
      date,
      actual: environmentData.training_data.target.values[index],
      predicted: null,
      type: "historical",
    })
  );

  const testData = environmentData.test_data.actual.dates.map(
    (date, index) => ({
      date,
      actual: environmentData.test_data.actual.values[index],
      predicted: environmentData.test_data.predicted.values[index],
      type: "test",
    })
  );

  const forecastData = environmentData.forecasts.dates.map((date, index) => ({
    date,
    actual: null,
    predicted: environmentData.forecasts.values[index],
    type: "forecast",
  }));

  const combinedData = [...historicalData, ...testData, ...forecastData];
  const forecastStartDate = testData[0]?.date;

  const chartConfig = {
    actual: {
      label: "Valeurs réelles",
      color: "hsl(var(--chart-1))",
    },
    predicted: {
      label: "Prévisions",
      color: "hsl(var(--chart-2))",
    },
  };

  return (
    <div>
      <ChartContainer config={chartConfig} className="h-[310px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={combinedData}
            margin={{ top: 10, right: 20, left: 10, bottom: 20 }}
          >
            <defs>
              <linearGradient id="actualGradient" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="hsl(var(--chart-1))"
                  stopOpacity={0.4}
                />
                <stop
                  offset="95%"
                  stopColor="hsl(var(--chart-1))"
                  stopOpacity={0.1}
                />
              </linearGradient>
              <linearGradient
                id="predictedGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="5%"
                  stopColor="hsl(var(--chart-2))"
                  stopOpacity={0.3}
                />
                <stop
                  offset="95%"
                  stopColor="hsl(var(--chart-2))"
                  stopOpacity={0.1}
                />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="2 2"
              stroke="hsl(var(--muted))"
              opacity={0.2}
            />

            <XAxis
              dataKey="date"
              axisLine={false}
              tickLine={false}
              tick={{
                fontSize: 10,
                fill: "hsl(var(--muted-foreground))",
              }}
              tickFormatter={(value) => {
                const date = new Date(value);
                return date.toLocaleDateString("fr-FR", {
                  month: "short",
                  year: "2-digit",
                });
              }}
              height={30}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{
                fontSize: 10,
                fill: "hsl(var(--muted-foreground))",
              }}
              width={40}
            />

            <ChartTooltip
              content={
                <ChartTooltipContent
                  formatter={(value, name) => [
                    value !== null ? Number(value).toFixed(2) : "N/A",
                    chartConfig[name as keyof typeof chartConfig]?.label ||
                      name,
                  ]}
                  labelFormatter={(value) => {
                    const date = new Date(value);
                    return date.toLocaleDateString("fr-FR", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    });
                  }}
                  labelClassName="font-medium text-sm"
                  className="bg-background/95 backdrop-blur-sm border shadow-lg rounded-lg p-3"
                />
              }
            />

            {forecastStartDate && (
              <ReferenceLine
                x={forecastStartDate}
                stroke="hsl(var(--muted-foreground))"
                strokeDasharray="3 3"
                opacity={0.6}
                label={{
                  value: "Début prévisions",
                  position: "top",
                  fontSize: 10,
                  fill: "hsl(var(--muted-foreground))",
                }}
              />
            )}

            <Area
              type="monotone"
              dataKey="actual"
              stroke={chartConfig.actual.color}
              fill="url(#actualGradient)"
              strokeWidth={2}
              dot={{
                r: 2,
                fill: chartConfig.actual.color,
                strokeWidth: 0,
              }}
              activeDot={{
                r: 5,
                stroke: chartConfig.actual.color,
                strokeWidth: 2,
                fill: "#fff",
              }}
              connectNulls={true}
            />

            <Area
              type="monotone"
              dataKey="predicted"
              stroke={chartConfig.predicted.color}
              fill="url(#predictedGradient)"
              strokeWidth={2}
              strokeDasharray="4 2"
              dot={{
                r: 2,
                fill: chartConfig.predicted.color,
                strokeWidth: 0,
              }}
              activeDot={{
                r: 5,
                stroke: chartConfig.predicted.color,
                strokeWidth: 2,
                fill: "#fff",
              }}
              connectNulls={true}
            />
          </AreaChart>
        </ResponsiveContainer>
      </ChartContainer>
    </div>
  );
};

export default EnvironmentForecastChart;
