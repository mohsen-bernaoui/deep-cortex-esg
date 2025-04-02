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
  waterConsumption: [
    { year: 2018, consumption: 1000, recycled: 200 },
    { year: 2019, consumption: 950, recycled: 220 },
    { year: 2020, consumption: 920, recycled: 250 },
    { year: 2021, consumption: 900, recycled: 270 },
    { year: 2022, consumption: 880, recycled: 300 },
  ],
};

interface WaterConsumptionProps {
  readonly color: string;
}
function WaterConsumption({ color }: WaterConsumptionProps) {
  return (
    <Card className="h-[400px] w-full">
      <CardHeader className="text-center">
        <CardTitle>Consommation d'Eau</CardTitle>
        <CardDescription>En mètres cubes</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center h-[calc(100%-80px)]">
        <ChartContainer
          config={{
            consumption: {
              label: "Consommation",
              color: "hsl(var(--chart-1))",
            },
            recycled: {
              label: "Recyclée",
              color: "hsl(var(--chart-2))",
            },
          }}
          className="h-[300px] w-full"
        >
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={mockData.waterConsumption}
              margin={{ left: 20, right: 20 }}
            >
              <defs>
                <linearGradient
                  id="colorConsumption"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="5%" stopColor={color} stopOpacity={0.8} />
                  <stop offset="95%" stopColor={color} stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorRecycled" x1="0" y1="0" x2="0" y2="1">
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
              <XAxis dataKey="year" />
              <YAxis />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Area
                type="monotone"
                dataKey="consumption"
                stroke={color}
                fillOpacity={1}
                fill="url(#colorConsumption)"
              />
              <Area
                type="monotone"
                dataKey="recycled"
                stroke="hsl(var(--chart-2))"
                fillOpacity={1}
                fill="url(#colorRecycled)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
export default WaterConsumption;
