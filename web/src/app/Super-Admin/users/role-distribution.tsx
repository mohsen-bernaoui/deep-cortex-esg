import { Card } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";

interface RoleDistributionProps {
  data: {
    superadmin: number;
    owner: number;
    employee: number;
    pending: number;
  };
}

const roleLabels = {
  superadmin: "Super Admins",
  owner: "Propriétaires",
  employee: "Employés",
  pending: "En Attente",
};

const colors = ["#007AFF", "#34C759", "#FF9500", "#8E8E93"];

export function RoleDistribution({ data }: RoleDistributionProps) {
  const total = Object.values(data).reduce((sum, value) => sum + value, 0);

  const chartData = Object.entries(data)
    .map(([key, value], index) => ({
      name: roleLabels[key as keyof typeof roleLabels],
      value: value,
      percentage: Math.round((value / total) * 100),
      color: colors[index],
    }))
    .filter((item) => item.value > 0);

  return (
    <Card className="p-6">
      <h3 className="text-lg font-medium mb-4">Répartition des Rôles</h3>
      <div className="flex flex-col ">
        <ChartContainer
          config={{
            value: {
              label: "Nombre",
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
                innerRadius={60}
                outerRadius={90}
                paddingAngle={2}
                dataKey="value"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <ChartTooltip content={<ChartTooltipContent />} />
            </PieChart>
          </ResponsiveContainer>
        </ChartContainer>

        <div className="mt-6">
          <h4 className="text-sm font-semibold mb-2 text-muted-foreground">
            Légende
          </h4>
          <div className="grid grid-cols-2 gap-y-2 gap-x-4">
            {chartData.map((item, index) => (
              <div key={index} className="flex items-center">
                <div
                  className="w-3 h-3 rounded-full mr-2"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-sm text-foreground">{item.name}</span>
                <span className="text-sm font-medium ml-auto text-muted-foreground">
                  {item.percentage}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
}
