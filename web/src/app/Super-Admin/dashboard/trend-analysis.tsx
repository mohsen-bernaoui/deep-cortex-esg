"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Line,
  LineChart,
  XAxis,
  YAxis,
  Area,
  AreaChart,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { TrendingUp, TrendingDown, Activity, Users } from "lucide-react";

interface TrendAnalysisProps {
  data: {
    users: { total: number; active: number; data?: any[] };
    companies: { total: number; verified: number; data?: any[] };
    documents: { total: number; validated: number; data?: any[] };
    employees: { total: number; active: number; data?: any[] };
  };
}

export function TrendAnalysis({ data }: TrendAnalysisProps) {
  console.log("🚀 ~ TrendAnalysis ~ data:", data)
  // Simuler des données de tendance sur 12 mois
  const trendData = Array.from({ length: 12 }, (_, i) => {
    const month = new Date(2024, i, 1).toLocaleDateString("fr-FR", {
      month: "short",
    });
    const progress = (i + 1) / 12;

    return {
      mois: month,
      utilisateurs: Math.floor(
        data.users.total * progress 
      ),
      entreprises: Math.floor(
        data.companies.total * progress 
      ),
      documents: Math.floor(
        data.documents.total * progress 
      ),
      employes: Math.floor(
        data.employees.total * progress
      ),
      activite: Math.floor(50 + Math.random() * 50), // Score d'activité
    };
  });

  // Calculer les tendances
  const currentMonth = trendData[trendData.length - 1];
  const previousMonth = trendData[trendData.length - 2];

  const trends = {
    users: (
      ((currentMonth.utilisateurs - previousMonth.utilisateurs) /
        previousMonth.utilisateurs) *
      100
    ).toFixed(1),
    companies: (
      ((currentMonth.entreprises - previousMonth.entreprises) /
        previousMonth.entreprises) *
      100
    ).toFixed(1),
    documents: (
      ((currentMonth.documents - previousMonth.documents) /
        previousMonth.documents) *
      100
    ).toFixed(1),
    employees: (
      ((currentMonth.employes - previousMonth.employes) /
        previousMonth.employes) *
      100
    ).toFixed(1),
  };

  return (
    <div className="space-y-6">
      {/* Cartes de tendances */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Tendance Utilisateurs
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{trends.users}%</div>
            <p className="text-xs text-muted-foreground flex items-center">
              {Number(trends.users) > 0 ? (
                <TrendingUp className="h-3 w-3 text-green-500 mr-1" />
              ) : (
                <TrendingDown className="h-3 w-3 text-red-500 mr-1" />
              )}
              vs mois précédent
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Tendance Entreprises
            </CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{trends.companies}%</div>
            <p className="text-xs text-muted-foreground flex items-center">
              {Number(trends.companies) > 0 ? (
                <TrendingUp className="h-3 w-3 text-green-500 mr-1" />
              ) : (
                <TrendingDown className="h-3 w-3 text-red-500 mr-1" />
              )}
              vs mois précédent
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Tendance Documents
            </CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{trends.documents}%</div>
            <p className="text-xs text-muted-foreground flex items-center">
              {Number(trends.documents) > 0 ? (
                <TrendingUp className="h-3 w-3 text-green-500 mr-1" />
              ) : (
                <TrendingDown className="h-3 w-3 text-red-500 mr-1" />
              )}
              vs mois précédent
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Tendance Employés
            </CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{trends.employees}%</div>
            <p className="text-xs text-muted-foreground flex items-center">
              {Number(trends.employees) > 0 ? (
                <TrendingUp className="h-3 w-3 text-green-500 mr-1" />
              ) : (
                <TrendingDown className="h-3 w-3 text-red-500 mr-1" />
              )}
              vs mois précédent
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Graphiques de tendances */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Évolution Annuelle</CardTitle>
            <CardDescription>
              Croissance des différentes métriques
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={trendData}>
                <XAxis dataKey="mois" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="utilisateurs"
                  stroke="#8884d8"
                  strokeWidth={2}
                  name="Utilisateurs"
                />
                <Line
                  type="monotone"
                  dataKey="entreprises"
                  stroke="#82ca9d"
                  strokeWidth={2}
                  name="Entreprises"
                />
                <Line
                  type="monotone"
                  dataKey="documents"
                  stroke="#ffc658"
                  strokeWidth={2}
                  name="Documents"
                />
                <Line
                  type="monotone"
                  dataKey="employes"
                  stroke="#ff7300"
                  strokeWidth={2}
                  name="Employés"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Score d'Activité</CardTitle>
            <CardDescription>
              Niveau d'engagement de la plateforme
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={400}>
              <AreaChart data={trendData}>
                <XAxis dataKey="mois" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="activite"
                  stroke="#8884d8"
                  fill="#8884d8"
                  fillOpacity={0.6}
                  name="Activité"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
