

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
import { ResponsiveContainer, XAxis, YAxis, LineChart, Line } from "recharts";
const mockData = {
  workAccidents: [
    { year: 2018, value: 10 },
    { year: 2019, value: 8 },
    { year: 2020, value: 7 },
    { year: 2021, value: 5 },
    { year: 2022, value: 4 },
  ],
};
interface WorkAccidentsProps {
  color: string;
}
export default function WorkAccidents({ color }: WorkAccidentsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Santé et Sécurité au Travail</CardTitle>
        <CardDescription>Nombre d'accidents du travail</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={{
            value: {
              label: "Accidents",
              color: color,
            },
          }}
          className="h-[300px]"
        >
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={mockData.workAccidents}>
              <XAxis dataKey="year" />
              <YAxis />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Line
                type="monotone"
                dataKey="value"
                stroke={color}
                strokeWidth={2}
                dot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
