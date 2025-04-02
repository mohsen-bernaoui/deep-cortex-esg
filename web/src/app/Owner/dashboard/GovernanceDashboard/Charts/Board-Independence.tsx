import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
const mockData = {
  boardIndependence: [
    { name: "Indépendants", value: 70 },
    { name: "Non-indépendants", value: 30 },
  ],
};
interface BoardIndependenceProps {
  color: string;
}
export default function BoardIndependence({ color }: BoardIndependenceProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Indépendance du Conseil d'Administration</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={{
            value: {
              label: "Pourcentage",
              color: color,
            },
          }}
          className="h-[300px]"
        >
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={mockData.boardIndependence}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
                label={({ name, percent }) =>
                  `${name} ${(percent * 100).toFixed(0)}%`
                }
              >
                {mockData.boardIndependence.map((entry, index) => (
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
