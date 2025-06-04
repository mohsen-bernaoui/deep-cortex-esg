import type React from "react";
import type { Environment } from "@/Types/ESG Metrics/Environment/Environment";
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

interface EnvironmentScoreOverviewProps {
  environmentData: Environment[];
  overallScore: number;
}

const EnvironmentScoreOverview: React.FC<EnvironmentScoreOverviewProps> = ({
  environmentData,
  overallScore,
}) => {
  // Group by category and calculate average scores
  const categoryScores: Record<string, { count: number; total: number }> = {};

  environmentData.forEach((env) => {
    const category = env.environmentSpecificData?.category || "Non catégorisé";
    if (!categoryScores[category]) {
      categoryScores[category] = { count: 0, total: 0 };
    }

    // Calculate a score based on model performance (R²)
    const score = (env.performance_metrics.R2 ?? 0) * 100;
    categoryScores[category].count += 1;
    categoryScores[category].total += score;
  });

  const data = Object.entries(categoryScores).map(
    ([category, { count, total }]) => ({
      name: category,
      score: total / count,
      fill: getCategoryColor(category),
      count: count,
    })
  );

  // Add overall score
  data.push({
    name: "Score Global",
    score: overallScore,
    fill: "hsl(var(--chart-5))",
    count: environmentData.length,
  });

  function getCategoryColor(category: string): string {
    const colors: Record<string, string> = {
      Émissions: "hsl(var(--chart-1))",
      Énergie: "hsl(var(--chart-2))",
      Eau: "hsl(var(--chart-3))",
      Déchets: "hsl(var(--chart-4))",
      Biodiversité: "hsl(var(--chart-6))",
      "Non catégorisé": "hsl(var(--muted-foreground))",
    };

    return colors[category] || "hsl(var(--chart-1))";
  }

  const chartConfig = {
    score: {
      label: "Score",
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
              {data.map((entry, index) => (
                <linearGradient
                  key={`gradient-${index}`}
                  id={`gradient-${index}`}
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="0%" stopColor={entry.fill} stopOpacity={0.8} />
                  <stop
                    offset="100%"
                    stopColor={entry.fill}
                    stopOpacity={0.3}
                  />
                </linearGradient>
              ))}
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
                fontSize: 10,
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
                fontSize: 10,
                fill: "hsl(var(--muted-foreground))",
              }}
              width={30}
            />
            <ChartTooltip
              content={
                <ChartTooltipContent
                  formatter={(value, name, props) => [
                    <div key="score-value" className="flex flex-col gap-1">
                      <div className="font-semibold text-sm">{`${Number(
                        value
                      ).toFixed(1)}/100`}</div>
                      <div className="text-xs text-muted-foreground">
                        {`${props.payload.count} métrique${
                          props.payload.count > 1 ? "s" : ""
                        }`}
                      </div>
                    </div>,
                    "Score",
                  ]}
                  labelClassName="font-medium text-sm"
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
                  fill={`url(#gradient-${index})`}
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

export default EnvironmentScoreOverview;
