"use client";

import type React from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Cell,
} from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

interface ESGScoreOverviewProps {
  environmentScore: number;
  socialScore: number;
  governanceScore: number;
  overallScore: number;
}

const ESGScoreOverview: React.FC<ESGScoreOverviewProps> = ({
  environmentScore,
  socialScore,
  governanceScore,
  overallScore,
}) => {
  const data = [
    {
      name: "Environnement",
      score: environmentScore,
      fill: "hsl(var(--chart-1))",
    },
    {
      name: "Social",
      score: socialScore,
      fill: "hsl(var(--chart-2))",
    },
    {
      name: "Gouvernance",
      score: governanceScore,
      fill: "hsl(var(--chart-3))",
    },
    {
      name: "Global",
      score: overallScore,
      fill: "hsl(var(--chart-4))",
    },
  ];

  const chartConfig = {
    score: {
      label: "Score ESG",
    },
    environment: {
      label: "Environnement",
      color: "hsl(var(--chart-1))",
    },
    social: {
      label: "Social",
      color: "hsl(var(--chart-2))",
    },
    governance: {
      label: "Gouvernance",
      color: "hsl(var(--chart-3))",
    },
    overall: {
      label: "Global",
      color: "hsl(var(--chart-4))",
    },
  };

  return (
    <div className="w-full h-full">
      <ChartContainer config={chartConfig} className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 10, right: 10, left: 10, bottom: 40 }}
            barCategoryGap="20%"
          >
            <defs>
              <linearGradient id="barGradient1" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  stopColor="hsl(var(--chart-1))"
                  stopOpacity={0.8}
                />
                <stop
                  offset="100%"
                  stopColor="hsl(var(--chart-1))"
                  stopOpacity={0.3}
                />
              </linearGradient>
              <linearGradient id="barGradient2" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  stopColor="hsl(var(--chart-2))"
                  stopOpacity={0.8}
                />
                <stop
                  offset="100%"
                  stopColor="hsl(var(--chart-2))"
                  stopOpacity={0.3}
                />
              </linearGradient>
              <linearGradient id="barGradient3" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  stopColor="hsl(var(--chart-3))"
                  stopOpacity={0.8}
                />
                <stop
                  offset="100%"
                  stopColor="hsl(var(--chart-3))"
                  stopOpacity={0.3}
                />
              </linearGradient>
              <linearGradient id="barGradient4" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  stopColor="hsl(var(--chart-4))"
                  stopOpacity={0.8}
                />
                <stop
                  offset="100%"
                  stopColor="hsl(var(--chart-4))"
                  stopOpacity={0.3}
                />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="hsl(var(--muted-foreground))"
              opacity={0.2}
              vertical={false}
            />
            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{
                fontSize: 11,
                fill: "hsl(var(--muted-foreground))",
                fontWeight: 500,
              }}
              angle={-30}
              textAnchor="end"
              height={50}
            />
            <YAxis
              domain={[0, 100]}
              axisLine={false}
              tickLine={false}
              tick={{
                fontSize: 11,
                fill: "hsl(var(--muted-foreground))",
              }}
              width={30}
            />
            <ChartTooltip
              content={
                <ChartTooltipContent
                  formatter={(value, name) => [
                    <div key="score-value" className="flex items-center gap-2">
                      <div className="text-base font-semibold">{`${Number(
                        value
                      ).toFixed(1)}/100`}</div>
                    </div>,
                    "Score",
                  ]}
                  labelClassName="font-medium text-foreground text-sm"
                  className="bg-background/95 backdrop-blur-sm border shadow-md rounded-md p-2"
                />
              }
            />
            <Bar
              dataKey="score"
              radius={[6, 6, 0, 0]}
              className="drop-shadow-sm"
            >
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={`url(#barGradient${index + 1})`}
                  stroke={entry.fill}
                  strokeWidth={1}
                  className="hover:opacity-90 transition-opacity duration-200"
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </ChartContainer>
    </div>
  );
};

export default ESGScoreOverview;
