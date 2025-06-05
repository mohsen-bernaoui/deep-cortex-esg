"use client";

import {
  Bar,
  BarChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";

interface StatsChartProps {
  data: {
    users: { total: number; active: number };
    companies: { total: number; verified: number };
    documents: { total: number; validated: number };
    employees: { total: number; active: number };
  };
}

export function StatsChart({ data }: StatsChartProps) {
  const chartData = [
    {
      name: "Utilisateurs",
      total: data.users.total,
      actif: data.users.active,
    },
    {
      name: "Entreprises",
      total: data.companies.total,
      actif: data.companies.verified,
    },
    {
      name: "Documents",
      total: data.documents.total,
      actif: data.documents.validated,
    },
    {
      name: "Employés",
      total: data.employees.total,
      actif: data.employees.active,
    },
  ];

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={chartData}>
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="total" fill="#8884d8" name="Total" />
        <Bar dataKey="actif" fill="#82ca9d" name="Actif/Validé" />
      </BarChart>
    </ResponsiveContainer>
  );
}
