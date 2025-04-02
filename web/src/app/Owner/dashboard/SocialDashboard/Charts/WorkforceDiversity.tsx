import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  ZAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const data = [
  { department: "RH", tenure: 5, size: 20, diversity: 0.7 },
  { department: "Ingénierie", tenure: 3, size: 50, diversity: 0.6 },
  { department: "Ventes", tenure: 4, size: 30, diversity: 0.5 },
  { department: "Marketing", tenure: 2, size: 25, diversity: 0.8 },
  { department: "Finance", tenure: 6, size: 15, diversity: 0.4 },
  { department: "Opérations", tenure: 4, size: 40, diversity: 0.6 },
  { department: "R&D", tenure: 7, size: 60, diversity: 0.65 },
  { department: "IT", tenure: 3, size: 35, diversity: 0.55 },
  { department: "Support Client", tenure: 2, size: 20, diversity: 0.75 },
  { department: "Legal", tenure: 8, size: 10, diversity: 0.45 },
  { department: "Communications", tenure: 3, size: 18, diversity: 0.7 },
  { department: "Achats", tenure: 5, size: 12, diversity: 0.6 },
  { department: "Production", tenure: 6, size: 80, diversity: 0.5 },
  { department: "Stratégie", tenure: 4, size: 8, diversity: 0.85 },
];

interface WorkforceDiversityProps {
  annee: string;
  region: string;
}

export function WorkforceDiversity({ annee, region }: WorkforceDiversityProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Diversité de la Main-d'Œuvre</CardTitle>
        <CardDescription>
          Score de diversité par taille de département et ancienneté moyenne
        </CardDescription>
      </CardHeader>
      <CardContent className="h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
            <XAxis
              dataKey="tenure"
              name="Ancienneté Moyenne (années)"
              unit=" années"
            />
            <YAxis
              dataKey="size"
              name="Taille du Département"
              unit=" employés"
            />
            <ZAxis
              dataKey="diversity"
              name="Score de Diversité"
              range={[50, 400]}
            />
            <Tooltip cursor={{ strokeDasharray: "3 3" }} />
            <Legend />
            <Scatter name="Départements" data={data} fill="#8884d8" />
          </ScatterChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
