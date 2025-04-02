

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
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis } from "recharts";
const mockData = {
  training: [
    { year: 2018, value: 20 },
    { year: 2019, value: 22 },
    { year: 2020, value: 25 },
    { year: 2021, value: 28 },
    { year: 2022, value: 30 },
  ],
};
interface TrainingProps {
  color: string;
}
export default function Training({ color }: TrainingProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Formation</CardTitle>
        <CardDescription>
          Heures moyennes de formation par employé
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={{
            value: {
              label: "Heures",
              color: color,
            },
          }}
          className="h-[300px]"
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={mockData.training}>
              <XAxis dataKey="year" />
              <YAxis />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="value" fill={color} />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
