

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ResponsiveContainer,
  Tooltip,
  Legend,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  ZAxis,
} from "recharts";

const data = [
  {
    facility: "Installation A",
    jobType: "Bureau",
    incidentRate: 0.5,
    severityRate: 2,
  },
  {
    facility: "Installation A",
    jobType: "Production",
    incidentRate: 2.5,
    severityRate: 8,
  },
  {
    facility: "Installation B",
    jobType: "Bureau",
    incidentRate: 0.3,
    severityRate: 1,
  },
  {
    facility: "Installation B",
    jobType: "Production",
    incidentRate: 1.8,
    severityRate: 6,
  },
  {
    facility: "Installation C",
    jobType: "Bureau",
    incidentRate: 0.2,
    severityRate: 1,
  },
  {
    facility: "Installation C",
    jobType: "Production",
    incidentRate: 1.5,
    severityRate: 5,
  },
];

interface SanteEtSecuriteAuTravailProps {
  year: string;
  region: string;
}

export function SanteEtSecuriteAuTravail({
  year,
  region,
}: SanteEtSecuriteAuTravailProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Santé et Sécurité au Travail</CardTitle>
        <CardDescription>
          Taux d'incidents et de gravité par installation et type de poste
        </CardDescription>
      </CardHeader>
      <CardContent className="h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
            <XAxis
              dataKey="incidentRate"
              name="Taux d'Incidents"
              unit="/100 travailleurs"
            />
            <YAxis
              dataKey="severityRate"
              name="Taux de Gravité"
              unit=" jours perdus/100 travailleurs"
            />
            <ZAxis dataKey="jobType" name="Type de Poste" />
            <Tooltip cursor={{ strokeDasharray: "3 3" }} />
            <Legend />
            <Scatter name="Installations" data={data} fill="#8884d8" />
          </ScatterChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
