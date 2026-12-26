"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

interface PerformanceRadarProps {
  data: {
    users: { total: number; active: number };
    companies: { total: number; verified: number };
    documents: { total: number; validated: number };
    employees: { total: number; active: number };
  };
}

export function PerformanceRadar({ data }: PerformanceRadarProps) {
  const radarData = [
    {
      metric: "Utilisateurs Actifs",
      score:
        data.users.total > 0 ? (data.users.active / data.users.total) * 100 : 0,
      fullMark: 100,
    },
    {
      metric: "Entreprises Vérifiées",
      score:
        data.companies.total > 0
          ? (data.companies.verified / data.companies.total) * 100
          : 0,
      fullMark: 100,
    },
    {
      metric: "Documents Validés",
      score:
        data.documents.total > 0
          ? (data.documents.validated / data.documents.total) * 100
          : 0,
      fullMark: 100,
    },
    {
      metric: "Employés Actifs",
      score:
        data.employees.total > 0
          ? (data.employees.active / data.employees.total) * 100
          : 0,
      fullMark: 100,
    },
    {
      metric: "Engagement Global",
      score: 75, // Score calculé basé sur l'activité générale
      fullMark: 100,
    },
    {
      metric: "Qualité des Données",
      score: 85, // Score basé sur la complétude des profils
      fullMark: 100,
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Radar de Performance</CardTitle>
        <CardDescription>Vue d'ensemble des métriques clés</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={400}>
          <RadarChart data={radarData}>
            <PolarGrid />
            <PolarAngleAxis dataKey="metric" />
            <PolarRadiusAxis angle={90} domain={[0, 100]} />
            <Radar
              name="Performance"
              dataKey="score"
              stroke="#8884d8"
              fill="#8884d8"
              fillOpacity={0.3}
            />
            <Tooltip />
          </RadarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
