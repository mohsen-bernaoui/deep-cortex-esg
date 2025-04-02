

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
  waste: [
    { year: 2018, industrial: 300, recyclable: 150, hazardous: 50 },
    { year: 2019, industrial: 290, recyclable: 160, hazardous: 45 },
    { year: 2020, industrial: 280, recyclable: 170, hazardous: 40 },
    { year: 2021, industrial: 270, recyclable: 180, hazardous: 35 },
    { year: 2022, industrial: 260, recyclable: 190, hazardous: 30 },
  ],
};

interface WasteProps {
  readonly color: string;
}
function Waste({ color }: WasteProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Déchets</CardTitle>
        <CardDescription>En tonnes</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={{
            industrial: {
              label: "Industriel",
              color: "hsl(var(--chart-1))",
            },
            recyclable: {
              label: "Recyclable",
              color: "hsl(var(--chart-3))",
            },
            hazardous: {
              label: "Dangereux",
              color: color,
            },
          }}
          className="h-[300px]"
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={mockData.waste}>
              <XAxis dataKey="year" />
              <YAxis />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Legend />
              <Bar
                dataKey="industrial"
                stackId="a"
                fill="hsl(var(--chart-1))"
              />
              <Bar
                dataKey="recyclable"
                stackId="a"
                fill="hsl(var(--chart-2))"
              />
              <Bar dataKey="hazardous" stackId="a" fill={ color } />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
export default Waste;
