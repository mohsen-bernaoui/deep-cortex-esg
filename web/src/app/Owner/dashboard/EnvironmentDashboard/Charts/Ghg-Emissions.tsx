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
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Legend,
} from "recharts";
const mockData = {
  ghgEmissions: [
    { year: 2018, scope1: 410, scope2: 190, scope3: 100 },
    { year: 2019, scope1: 400, scope2: 180, scope3: 90 },
    { year: 2020, scope1: 390, scope2: 170, scope3: 80 },
    { year: 2021, scope1: 380, scope2: 160, scope3: 70 },
    { year: 2022, scope1: 370, scope2: 150, scope3: 60 },
    { year: 2023, scope1: 360, scope2: 140, scope3: 55 },
    { year: 2024, scope1: 350, scope2: 130, scope3: 50 },
    { year: 2025, scope1: 340, scope2: 120, scope3: 45 },
    { year: 2026, scope1: 330, scope2: 110, scope3: 40 },
    { year: 2027, scope1: 320, scope2: 100, scope3: 35 },
    { year: 2028, scope1: 310, scope2: 90, scope3: 30 },
  ],
};

interface GhgEmissionsProps {
  readonly color: string;
}
function GhgEmissions({ color }: GhgEmissionsProps) {
  return (
    <Card className="h-[400px] w-full">
      <CardHeader className="text-center">
        <CardTitle>Émissions de GES</CardTitle>
        <CardDescription>En tonnes de CO2 équivalent</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center h-[calc(100%-80px)]">
        <ChartContainer
          config={{
            scope1: {
              label: "Scope 1",
              color: "hsl(var(--chart-1))",
            },
            scope2: {
              label: "Scope 2",
              color: color,
            },
            scope3: {
              label: "Scope 3",
              color: "hsl(var(--chart-3))",
            },
          }}
          className="h-[300px] w-full"
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={mockData.ghgEmissions}
              margin={{ left: 20, right: 20 }}
            >
              <XAxis dataKey="year" />
              <YAxis />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Legend />
              <Bar dataKey="scope1" stackId="a" fill="hsl(var(--chart-1))" />
              <Bar dataKey="scope2" stackId="a" fill={color} />
              <Bar dataKey="scope3" stackId="a" fill="hsl(var(--chart-3))" />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
export default GhgEmissions;
