import type React from "react";
import type { Social } from "@/Types/ESG Metrics/Social/Social";
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

interface SocialCategoryBreakdownProps {
  socialData: Social[];
}

const SocialCategoryBreakdown: React.FC<SocialCategoryBreakdownProps> = ({
  socialData,
}) => {
  // Count metrics by category
  const categoryCounts: Record<string, number> = {};

  socialData.forEach((soc) => {
    const category = soc.socialSpecificData?.category || "Non catégorisé";
    if (!categoryCounts[category]) {
      categoryCounts[category] = 0;
    }
    categoryCounts[category] += 1;
  });

  const data = Object.entries(categoryCounts).map(([category, count]) => ({
    name: category,
    value: count,
    fill: getCategoryColor(category),
  }));

  function getCategoryColor(category: string): string {
    const colors: Record<string, string> = {
      Diversité: "hsl(var(--chart-1))",
      "Santé et Sécurité": "hsl(var(--chart-2))",
      Formation: "hsl(var(--chart-3))",
      "Droits Humains": "hsl(var(--chart-4))",
      "Non catégorisé": "hsl(var(--muted-foreground))",
    };

    return colors[category] || "hsl(var(--chart-1))";
  }

  const chartConfig = {
    value: {
      label: "Métriques",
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
              <filter
                id="socialShadow"
                x="-50%"
                y="-50%"
                width="200%"
                height="200%"
              >
                <feDropShadow
                  dx="1"
                  dy="1"
                  stdDeviation="2"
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
              filter="url(#socialShadow)"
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
                    `${value} métrique${Number(value) > 1 ? "s" : ""}`,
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

export default SocialCategoryBreakdown;
