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
  ghgIntensity: [
    { year: 1999, value: 0.3 },
    { year: 2000, value: 0.29 },
    { year: 2001, value: 0.28 },
    { year: 2002, value: 0.27 },
    { year: 2003, value: 0.26 },
    { year: 2004, value: 0.26 },
    { year: 2005, value: 0.25 },
    { year: 2006, value: 0.24 },
    { year: 2007, value: 0.23 },
    { year: 2008, value: 0.22 },
    { year: 2009, value: 0.21 },
    { year: 2010, value: 0.21 },
    { year: 2011, value: 0.2 },
    { year: 2012, value: 0.19 },
    { year: 2013, value: 0.18 },
    { year: 2014, value: 0.18 },
    { year: 2015, value: 0.17 },
    { year: 2016, value: 0.16 },
    { year: 2017, value: 0.16 },
    { year: 2018, value: 0.15 },
    { year: 2019, value: 0.14 },
    { year: 2020, value: 0.13 },
    { year: 2021, value: 0.13 },
    { year: 2022, value: 0.12 },
    { year: 2023, value: 0.11 },
    { year: 2024, value: 0.11 },
    { year: 2025, value: 0.1 },
    { year: 2026, value: 0.09 },
    { year: 2027, value: 0.09 },
    { year: 2028, value: 0.08 },
    { year: 2029, value: 0.07 },
    { year: 2030, value: 0.07 },
    { year: 2031, value: 0.06 },
    { year: 2032, value: 0.06 },
    { year: 2033, value: 0.05 },
    { year: 2034, value: 0.05 },
    { year: 2035, value: 0.04 },
  ],
};

interface GhgIntensityProps {
  readonly color: string;
}
function GhgIntensity({ color }: GhgIntensityProps) {
  return (
    <Card className="h-[400px] w-full">
      <CardHeader className="text-center">
        <CardTitle>Intensité des Émissions de GES</CardTitle>
        <CardDescription>
          En tonnes de CO2e par million d'euros de revenus
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center h-[calc(100%-80px)]">
        <ChartContainer
          config={{
            value: {
              label: "Intensité",
              color: color,
            },
          }}
          className="h-[300px] w-full"
        >
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={mockData.ghgIntensity}
              margin={{ left: 20, right: 20 }}
            >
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
export default GhgIntensity;
