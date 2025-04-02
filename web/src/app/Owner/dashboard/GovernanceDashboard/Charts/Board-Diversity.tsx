import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
const mockData = {
  boardDiversity: [
    { name: "Hommes", value: 60 },
    { name: "Femmes", value: 40 },
  ],
};
interface BoardDiversityProps {
  color: string;
}
export default function BoardDiversity({ color }: BoardDiversityProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Diversité du Conseil d'Administration</CardTitle>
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
                data={mockData.boardDiversity}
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
                {mockData.boardDiversity.map((entry, index) => (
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
