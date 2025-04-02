import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
const mockData = {
  energyMix: [
    { name: "Solaire", value: 30 },
    { name: "Éolien", value: 20 },
    { name: "Hydraulique", value: 15 },
    { name: "Gaz", value: 25 },
    { name: "Charbon", value: 10 },
  ],
};
interface EnergyMixProps {
  readonly color: string;
}
function EnergyMix({ color }: EnergyMixProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Mix Énergétique</CardTitle>
        <CardDescription>Répartition des sources d'énergie</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={{
            value: {
              label: "Pourcentage",
              color: "color",
            },
          }}
          className="h-[300px]"
        >
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={mockData.energyMix}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={80}
                fill="#00ff00"
                dataKey="value"
                label={({ name, percent }) =>
                  `${name} ${(percent * 100).toFixed(0)}%`
                }
              >
                {mockData.energyMix.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={`${color}${(index + 3) * 20}`}
                  />
                ))}
              </Pie>
              <ChartTooltip content={<ChartTooltipContent />} />
            </PieChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
export default EnergyMix;
