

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
  ethicsViolations: [
    { year: 2018, value: 5 },
    { year: 2019, value: 4 },
    { year: 2020, value: 3 },
    { year: 2021, value: 2 },
    { year: 2022, value: 1 },
  ],
};
interface EthicsViolationsProps {
  color: string;
}
export default function EthicsViolations({ color }: EthicsViolationsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Éthique et Lutte contre la Corruption</CardTitle>
        <CardDescription>Nombre de violations signalées</CardDescription>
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
            <BarChart data={mockData.ethicsViolations}>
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
