

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ResponsiveContainer,
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
} from "recharts";

const data = [
  { region: "Amérique du Nord", investment: 500000, projects: 20 },
  { region: "Europe", investment: 400000, projects: 15 },
  { region: "Asie", investment: 300000, projects: 12 },
  { region: "Amérique du Sud", investment: 200000, projects: 8 },
  { region: "Afrique", investment: 100000, projects: 5 },
];

interface InvestissementCommunautaireProps {
  color: string;
}

export function InvestissementCommunautaire({
  color,
}: InvestissementCommunautaireProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Investissement Communautaire</CardTitle>
        <CardDescription>
          Montant investi et nombre de projets par région
        </CardDescription>
      </CardHeader>
      <CardContent className="h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data}>
            <XAxis dataKey="region" />
            <YAxis yAxisId="left" />
            <YAxis yAxisId="right" orientation="right" />
            <Tooltip />
            <Legend />
            <CartesianGrid stroke="#f5f5f5" />
            <Bar
              yAxisId="left"
              dataKey="investment"
              fill={color}
              name="Investissement ($)"
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="projects"
              stroke="#ff7300"
              name="Projets"
            />
          </ComposedChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
