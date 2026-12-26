import { Card } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";

interface GeographicDistributionProps {
  data: Record<string, number>;
}

const colors = [
  "#0A84FF", // iOS blue
  "#30D158", // iOS green
  "#FF9F0A", // iOS orange
  "#5E5E5E", // system gray
  "#FF453A", // iOS red (destructive)
];

export function GeographicDistribution({ data }: GeographicDistributionProps) {
  const total = Object.values(data).reduce((sum, value) => sum + value, 0);

  const chartData = Object.entries(data)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5) // Top 5 pays
    .map(([country, count], index) => ({
      name: country,
      value: count,
      percentage: Math.round((count / total) * 100),
      color: colors[index % colors.length],
    }));

  return (
    <Card className="p-6">
      <h3 className="text-lg font-medium mb-4">Répartition Géographique</h3>
      <div className="flex flex-col ">
        <ChartContainer
          config={{
            value: {
              label: "Utilisateurs",
            },
          }}
          className="flex-1"
        >
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                outerRadius={90}
                paddingAngle={2}
                dataKey="value"
                label={({ name, percent }) =>
                  `${name}: ${(percent * 100).toFixed(0)}%`
                }
                labelLine={false}
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <ChartTooltip content={<ChartTooltipContent />} />
            </PieChart>
          </ResponsiveContainer>
        </ChartContainer>

        <div className="space-y-2 mt-4">
          {chartData.map((item, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-sm">{item.name}</span>
              </div>
              <span className="text-sm font-medium">{item.percentage}%</span>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}
