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
  Legend
} from "recharts";
const mockData = {
  genderPayGap: [
    { category: "Cadres", male: 100, female: 85 },
    { category: "Employés", male: 100, female: 92 },
    { category: "Ouvriers", male: 100, female: 95 },
  ]
};
interface GenderPayGapProps {
  color: string;
}

export default function GenderPayGap({ color }: GenderPayGapProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Écart Salarial Hommes-Femmes</CardTitle>
        <CardDescription>Par catégorie professionnelle</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={{
            male: {
              label: "Hommes",
              color: "hsl(var(--chart-1))",
            },
            female: {
              label: "Femmes",
              color: { color },
            },
          }}
          className="h-[300px]"
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={mockData.genderPayGap} layout="vertical">
              <XAxis type="number" domain={[0, 100]} />
              <YAxis dataKey="category" type="category" />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Legend />
              <Bar dataKey="male" fill="hsl(var(--chart-1))" />
              <Bar dataKey="female" fill={color} />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
