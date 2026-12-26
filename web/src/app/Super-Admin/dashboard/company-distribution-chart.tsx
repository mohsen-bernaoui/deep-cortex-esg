"use client";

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
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

interface CompanyDistributionChartProps {
  data: { total: number; verified: number; data?: any[] };
}

export function CompanyDistributionChart({
  data,
}: CompanyDistributionChartProps) {
  // Prepare verification status data
  const chartData = [
    {
      name: "Entreprises Vérifiées",
      value: data.verified,
      color: "#22c55e",
    },
    {
      name: "En Attente de Vérification",
      value: data.total - data.verified,
      color: "#f59e0b",
    },
  ];

  // Prepare company types data
  const companyTypes =
    data.data?.reduce((acc: any, company: any) => {
      const type = company.CompanyInformation?.CompanyType || "Non spécifié";
      acc[type] = (acc[type] || 0) + 1;
      return acc;
    }, {}) || {};

  const typeData = Object.entries(companyTypes).map(([type, count]) => ({
    name: type,
    value: count as number,
    color: `hsl(${Math.random() * 360}, 70%, 50%)`,
  }));

  return (
    <div className="grid gap-4">
      {/* Verification Status Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Statut de Vérification des Entreprises</CardTitle>
          <CardDescription>
            Répartition par statut de vérification
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <ChartContainer
                config={{
                  verified: {
                    label: "Vérifiées",
                    color: "#22c55e",
                  },
                  pending: {
                    label: "En attente",
                    color: "#f59e0b",
                  },
                }}
              >
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    dataKey="value"
                    label={({ name, percent }) =>
                      `${name}: ${(percent * 100).toFixed(0)}%`
                    }
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <ChartTooltip content={<ChartTooltipContent />} />
                </PieChart>
              </ChartContainer>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Company Types Chart */}
      {typeData.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Types d'Entreprises</CardTitle>
            <CardDescription>Répartition par type d'entreprise</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <ChartContainer config={{}}>
                  <PieChart>
                    <Pie
                      data={typeData}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      dataKey="value"
                      label={({ name, value }) => `${name}: ${value}`}
                    >
                      {typeData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <ChartTooltip content={<ChartTooltipContent />} />
                  </PieChart>
                </ChartContainer>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
