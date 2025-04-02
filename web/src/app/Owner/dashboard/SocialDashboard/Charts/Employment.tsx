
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
import {
  ResponsiveContainer,
  XAxis,
  YAxis,
  Legend,
  Area,
  AreaChart,
} from "recharts";
const mockData = {
  employment: [
    { year: 2018, cdi: 800, cdd: 150, freelance: 50 },
    { year: 2019, cdi: 850, cdd: 140, freelance: 60 },
    { year: 2020, cdi: 900, cdd: 130, freelance: 70 },
    { year: 2021, cdi: 950, cdd: 120, freelance: 80 },
    { year: 2022, cdi: 1000, cdd: 110, freelance: 90 },
  ],
};
interface EmploymentProps {
  color: string;
}
export default function Employment({ color }: EmploymentProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Emploi</CardTitle>
        <CardDescription>Répartition par type de contrat</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={{
            cdi: {
              label: "CDI",
              color: { color },
            },
            cdd: {
              label: "CDD",
              color: "hsl(var(--chart-2))",
            },
            freelance: {
              label: "Freelance",
              color: "hsl(var(--chart-3))",
            },
          }}
          className="h-[300px]"
        >
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={mockData.employment}>
              <XAxis dataKey="year" />
              <YAxis />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Legend />
              <Area
                type="monotone"
                dataKey="cdi"
                stackId="1"
                stroke={color}
                fill={color}
              />
              <Area
                type="monotone"
                dataKey="cdd"
                stackId="1"
                stroke="hsl(var(--chart-2))"
                fill="hsl(var(--chart-2))"
              />
              <Area
                type="monotone"
                dataKey="freelance"
                stackId="1"
                stroke="hsl(var(--chart-3))"
                fill="hsl(var(--chart-3))"
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
