"use client";

import type React from "react";
import {
  Line,
  LineChart,
  CartesianGrid,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Dot,
} from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

interface TimelineData {
  date: string;
  environment: number;
  social: number;
  governance: number;
  overall: number;
}

interface ESGScoreTimelineProps {
  timelineData: TimelineData[];
}

const ESGScoreTimeline: React.FC<ESGScoreTimelineProps> = ({
  timelineData,
}) => {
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
    overall: {
      label: "Global",
      color: "hsl(var(--chart-4))",
    },
  };

  const CustomDot = (props: any) => {
    const { cx, cy, fill } = props;
    return (
      <Dot
        cx={cx}
        cy={cy}
        r={3}
        fill={fill}
        stroke="hsl(var(--background))"
        strokeWidth={2}
        className="drop-shadow-sm"
      />
    );
  };

  return (
    <div className="w-full h-full">
      <ChartContainer config={chartConfig} className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={timelineData}
            margin={{ top: 10, right: 10, left: 10, bottom: 10 }}
          >
            <defs>
              <filter id="glow">
                <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <CartesianGrid
              strokeDasharray="2 2"
              stroke="hsl(var(--muted-foreground))"
              opacity={0.15}
            />
            <XAxis
              dataKey="date"
              axisLine={false}
              tickLine={false}
              tick={{
                fontSize: 11,
                fill: "hsl(var(--muted-foreground))",
              }}
              height={30}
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
            <Line
              type="monotone"
              dataKey="environment"
              stroke="var(--color-environment)"
              strokeWidth={2.5}
              dot={<CustomDot />}
              activeDot={{
                r: 5,
                stroke: "var(--color-environment)",
                strokeWidth: 2,
                filter: "url(#glow)",
              }}
              className="drop-shadow-sm"
            />
            <Line
              type="monotone"
              dataKey="social"
              stroke="var(--color-social)"
              strokeWidth={2.5}
              dot={<CustomDot />}
              activeDot={{
                r: 5,
                stroke: "var(--color-social)",
                strokeWidth: 2,
                filter: "url(#glow)",
              }}
              className="drop-shadow-sm"
            />
            <Line
              type="monotone"
              dataKey="governance"
              stroke="var(--color-governance)"
              strokeWidth={2.5}
              dot={<CustomDot />}
              activeDot={{
                r: 5,
                stroke: "var(--color-governance)",
                strokeWidth: 2,
                filter: "url(#glow)",
              }}
              className="drop-shadow-sm"
            />
            <Line
              type="monotone"
              dataKey="overall"
              stroke="var(--color-overall)"
              strokeWidth={2.5}
              dot={<CustomDot />}
              activeDot={{
                r: 5,
                stroke: "var(--color-overall)",
                strokeWidth: 2,
                filter: "url(#glow)",
              }}
              className="drop-shadow-sm"
            />
          </LineChart>
        </ResponsiveContainer>
      </ChartContainer>
    </div>
  );
};

export default ESGScoreTimeline;
