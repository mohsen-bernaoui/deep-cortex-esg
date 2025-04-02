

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
  dataBreaches: [
    { year: 2018, value: 2 },
    { year: 2019, value: 1 },
    { year: 2020, value: 1 },
    { year: 2021, value: 0 },
    { year: 2022, value: 0 },
  ],
};

interface DataBreachesProps {
  color: string;
}
export default function DataBreaches({ color }: DataBreachesProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Confidentialité des Données</CardTitle>
        <CardDescription>Nombre de violations de données</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={{
            value: {
              label: "Violations",
              color: color,
            },
          }}
          className="h-[300px]"
        >
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={mockData.dataBreaches}>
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
