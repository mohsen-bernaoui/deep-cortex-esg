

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
  communityInvestment: [
    { year: 2018, value: 500000 },
    { year: 2019, value: 520000 },
    { year: 2020, value: 580000 },
    { year: 2021, value: 650000 },
    { year: 2022, value: 720000 },
    { year: 2023, value: 770000 },
    { year: 2024, value: 800000 },
    { year: 2025, value: 850000 },
    { year: 2026, value: 890000 },
    { year: 2027, value: 950000 },
    { year: 2028, value: 1000000 },
    { year: 2029, value: 1055000 },
    { year: 2030, value: 1100000 },
    { year: 2031, value: 1155000 },
    { year: 2032, value: 1220000 },
    { year: 2033, value: 1285000 },
    { year: 2034, value: 1340000 },
    { year: 2035, value: 1400000 },
  ],
};

interface CommunityInvestmentProps {
  color: string;
}
export default function CommunityInvestment({
  color,
}: CommunityInvestmentProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Investissement dans les Communautés Locales</CardTitle>
        <CardDescription>En euros</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={{
            value: {
              label: "Investissement",
              color: color,
            },
          }}
          className="h-[300px]"
        >
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={mockData.communityInvestment}>
              <defs>
                <linearGradient
                  id="colorInvestment"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="5%" stopColor={color} stopOpacity={0.8} />
                  <stop offset="95%" stopColor={color} stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="year" />
              <YAxis />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Area
                type="monotone"
                dataKey="value"
                stroke={color}
                fillOpacity={1}
                fill="url(#colorInvestment)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
