"use client";

import type React from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

interface ESGScoreComparisonProps {
  companyScores: {
    environment: number;
    social: number;
    governance: number;
    overall: number;
  };
  industryAverages: {
    environment: number;
    social: number;
    governance: number;
    overall: number;
  };
}

const ESGScoreComparison: React.FC<ESGScoreComparisonProps> = ({
  companyScores,
  industryAverages,
}) => {
  const data = [
    {
      name: "Environnement",
      company: companyScores.environment,
      industry: industryAverages.environment,
    },
    {
      name: "Social",
      company: companyScores.social,
      industry: industryAverages.social,
    },
    {
      name: "Gouvernance",
      company: companyScores.governance,
      industry: industryAverages.governance,
    },
    {
      name: "Global",
      company: companyScores.overall,
      industry: industryAverages.overall,
    },
  ];

  const chartConfig = {
    company: {
      label: "Entreprise",
      color: "hsl(var(--chart-1))",
    },
    industry: {
      label: "Moyenne du secteur",
      color: "hsl(var(--chart-2))",
    },
  };

  return (
    <div className="w-full h-full">
      <ChartContainer config={chartConfig} className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 10, right: 10, left: 10, bottom: 40 }}
            barCategoryGap="15%"
          >
            <defs>
              <pattern
                id="companyPattern"
                patternUnits="userSpaceOnUse"
                width="4"
                height="4"
              >
                <rect
                  width="4"
                  height="4"
                  fill="hsl(var(--chart-1))"
                  opacity="0.1"
                />
                <rect width="2" height="2" fill="hsl(var(--chart-1))" />
              </pattern>
              <linearGradient id="companyGradient" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  stopColor="hsl(var(--chart-1))"
                  stopOpacity={0.9}
                />
                <stop
                  offset="100%"
                  stopColor="hsl(var(--chart-1))"
                  stopOpacity={0.4}
                />
              </linearGradient>
              <linearGradient id="industryGradient" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  stopColor="hsl(var(--chart-2))"
                  stopOpacity={0.7}
                />
                <stop
                  offset="100%"
                  stopColor="hsl(var(--chart-2))"
                  stopOpacity={0.3}
                />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="2 2"
              stroke="hsl(var(--muted-foreground))"
              opacity={0.15}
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
              angle={-25}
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
                    `${Number(value).toFixed(1)}/100`,
                    chartConfig[name as keyof typeof chartConfig]?.label ||
                      name,
                  ]}
                  labelClassName="font-medium text-sm"
                  className="bg-background/95 backdrop-blur-sm border shadow-md rounded-md p-2"
                />
              }
            />
            <Bar
              dataKey="company"
              fill="url(#companyGradient)"
              radius={[4, 4, 0, 0]}
              stroke="hsl(var(--chart-1))"
              strokeWidth={1}
              className="drop-shadow-sm hover:opacity-90 transition-opacity duration-200"
            />
            <Bar
              dataKey="industry"
              fill="url(#industryGradient)"
              radius={[4, 4, 0, 0]}
              stroke="hsl(var(--chart-2))"
              strokeWidth={1}
              className="drop-shadow-sm hover:opacity-90 transition-opacity duration-200"
            />
          </BarChart>
        </ResponsiveContainer>
      </ChartContainer>
    </div>
  );
};

export default ESGScoreComparison;
