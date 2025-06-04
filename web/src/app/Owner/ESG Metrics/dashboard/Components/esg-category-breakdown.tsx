"use client";

import type React from "react";
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

interface ESGCategoryBreakdownProps {
  environmentCount: number;
  socialCount: number;
  governanceCount: number;
}

const ESGCategoryBreakdown: React.FC<ESGCategoryBreakdownProps> = ({
  environmentCount,
  socialCount,
  governanceCount,
}) => {
  const data = [
    {
      name: "Environnement",
      value: environmentCount,
      fill: "hsl(var(--chart-1))",
    },
    {
      name: "Social",
      value: socialCount,
      fill: "hsl(var(--chart-2))",
    },
    {
      name: "Gouvernance",
      value: governanceCount,
      fill: "hsl(var(--chart-3))",
    },
  ];

  const total = environmentCount + socialCount + governanceCount;

  const chartConfig = {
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
  };

  const renderCustomLabel = ({
    cx,
    cy,
    midAngle,
    innerRadius,
    outerRadius,
    percent,
  }: any) => {
    const RADIAN = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    if (percent < 0.08) return null;

    return (
      <text
        x={x}
        y={y}
        fill="white"
        textAnchor={x > cx ? "start" : "end"}
        dominantBaseline="central"
        className="font-semibold text-xs drop-shadow-lg"
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  return (
    <div className="w-full h-full">
      <ChartContainer config={chartConfig} className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart margin={{ top: 10, right: 10, left: 10, bottom: 10 }}>
            <defs>
              <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
                <feDropShadow
                  dx="2"
                  dy="2"
                  stdDeviation="3"
                  floodOpacity="0.3"
                />
              </filter>
            </defs>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={renderCustomLabel}
              outerRadius={100}
              innerRadius={35}
              fill="#8884d8"
              dataKey="value"
              stroke="hsl(var(--background))"
              strokeWidth={2}
              filter="url(#shadow)"
            >
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.fill}
                  className="hover:opacity-80 transition-opacity duration-200"
                />
              ))}
            </Pie>
            <ChartTooltip
              content={
                <ChartTooltipContent
                  formatter={(value, name) => [
                    <div key={name} className="flex items-center gap-2">
                      <span className="font-medium">{`${value} métriques`}</span>
                      <span className="text-muted-foreground text-xs">{`(${(
                        (Number(value) / total) *
                        100
                      ).toFixed(1)}%)`}</span>
                    </div>,
                    name,
                  ]}
                  className="bg-background/95 backdrop-blur-sm border shadow-md rounded-md p-2"
                />
              }
            />
          </PieChart>
        </ResponsiveContainer>
      </ChartContainer>
    </div>
  );
};

export default ESGCategoryBreakdown;
