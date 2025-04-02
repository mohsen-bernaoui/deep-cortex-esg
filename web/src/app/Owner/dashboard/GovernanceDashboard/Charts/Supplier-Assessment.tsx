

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
  supplierAssessment: [
    { category: "Environnement", score: 80 },
    { category: "Droits du travail", score: 75 },
    { category: "Droits de l'Homme", score: 85 },
    { category: "Anti-corruption", score: 90 },
    { category: "Santé et sécurité", score: 85 },
  ],
};
interface SupplierAssessmentProps {
  color: string;
}
export default function SupplierAssessment({ color }: SupplierAssessmentProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Évaluation des Fournisseurs</CardTitle>
        <CardDescription>Scores par catégorie</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={{
            score: {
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
              data={mockData.supplierAssessment}
            >
              <PolarGrid />
              <PolarAngleAxis dataKey="category" />
              <PolarRadiusAxis angle={30} domain={[0, 100]} />
              <Radar
                name="Score"
                dataKey="score"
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
