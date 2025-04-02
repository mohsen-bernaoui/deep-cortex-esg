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
import { ResponsiveContainer, XAxis, YAxis, Area, AreaChart } from "recharts";

const mockData = {
  energyConsumption: [
    { year: 2021, renewable: 45, nonRenewable: 55 },
    { year: 2022, renewable: 50, nonRenewable: 50 },
    { year: 2023, renewable: 55, nonRenewable: 45 },
    { year: 2024, renewable: 60, nonRenewable: 40 },
    { year: 2025, renewable: 65, nonRenewable: 35 },
    { year: 2026, renewable: 70, nonRenewable: 30 },
    { year: 2027, renewable: 75, nonRenewable: 25 },
    { year: 2028, renewable: 80, nonRenewable: 20 },
  ],
};

interface EnergyConsumptionProps {
  readonly color: string;
}

function EnergyConsumption({ color }: EnergyConsumptionProps) {
  return (
    <Card className="h-[400px] w-full">
      <CardHeader className="text-center">
        <CardTitle>Consommation d'Énergie</CardTitle>
        <CardDescription>En MWh</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center h-[calc(100%-80px)]">
        <ChartContainer
          config={{
            renewable: {
              label: "Renouvelable",
              color: "hsl(var(--chart-1))",
            },
            nonRenewable: {
              label: "Non-Renouvelable",
              color: "hsl(var(--chart-2))",
            },
          }}
          className="h-[300px] w-full"
        >
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={mockData.energyConsumption}
              margin={{ left: 20, right: 20 }}
            >
              <defs>
                <linearGradient id="colorRenewable" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={color} stopOpacity={0.8} />
                  <stop offset="95%" stopColor={color} stopOpacity={0} />
                </linearGradient>
                <linearGradient
                  id="colorNonRenewable"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="5%"
                    stopColor="hsl(var(--chart-2))"
                    stopOpacity={0.8}
                  />
                  <stop
                    offset="95%"
                    stopColor="hsl(var(--chart-2))"
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>
              <XAxis dataKey="year" tickMargin={10} tick={{ fontSize: 12 }} />
              <YAxis tickMargin={10} tick={{ fontSize: 12 }} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Area
                type="monotone"
                dataKey="renewable"
                stroke={color}
                fillOpacity={1}
                fill="url(#colorRenewable)"
              />
              <Area
                type="monotone"
                dataKey="nonRenewable"
                stroke="hsl(var(--chart-2))"
                fillOpacity={1}
                fill="url(#colorNonRenewable)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}

export default EnergyConsumption;
