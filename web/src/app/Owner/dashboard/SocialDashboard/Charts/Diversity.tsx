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
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts";
const mockData = {
  diversity: [
    { axis: "Genre", value: 0.78 },
    { axis: "Âge", value: 0.65 },
    { axis: "Origine", value: 0.72 },
    { axis: "Handicap", value: 0.55 },
    { axis: "Formation", value: 0.85 },
  ],
};

interface DiversityProps {
  color: string;
}
export default function Diversity({ color }: DiversityProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Diversité et Égalité des Chances</CardTitle>
        <CardDescription>Score par catégorie</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={{
            value: {
              label: "Score",
              color: color,
            },
          }}
          className="h-[300px]"
        >
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart
              cx="50%"
              cy="50%"
              outerRadius="80%"
              data={mockData.diversity}
            >
              <PolarGrid />
              <PolarAngleAxis dataKey="axis" />
              <PolarRadiusAxis angle={30} domain={[0, 1]} />
              <Radar
                name="Diversité"
                dataKey="value"
                stroke={color}
                fill={color}
                fillOpacity={0.6}
              />
              <ChartTooltip content={<ChartTooltipContent />} />
            </RadarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
