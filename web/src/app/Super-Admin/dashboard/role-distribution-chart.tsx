"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from "recharts";

interface RoleDistributionChartProps {
  data: { total: number; active: number; data?: any[] };
}

export function RoleDistributionChart({ data }: RoleDistributionChartProps) {
  if (!data.data || data.data.length === 0) {
    return (
      <Card className="border-none shadow-lg">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-gray-800">
            Répartition par Rôles
          </CardTitle>
          <CardDescription className="text-gray-500">
            Aucune donnée disponible
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[300px] flex items-center justify-center text-gray-400">
            Aucun utilisateur trouvé
          </div>
        </CardContent>
      </Card>
    );
  }

  // Role distribution analysis
  const roleDistribution = data.data.reduce((acc: any, user: any) => {
    const role = user.User.Role || "Non défini";
    const roleLabel =
      {
        superadmin: "Super Admin",
        owner: "Propriétaire",
        employee: "Employé",
        pending: "En attente",
        admin: "Administrateur",
      }[role] || role;

    acc[roleLabel] = (acc[roleLabel] || 0) + 1;
    return acc;
  }, {});

  const colors = [
    "#6366F1", // indigo
    "#2DD4BF", // teal
    "#F59E0B", // amber
    "#EC4899", // pink
    "#8B5CF6", // violet
    "#10B981", // emerald
  ];

  const chartData = Object.entries(roleDistribution).map(
    ([role, count], index) => ({
      name: role,
      value: count as number,
      color: colors[index % colors.length],
      percentage: (((count as number) / data.total) * 100).toFixed(1),
    })
  );

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white p-3 shadow-lg rounded-lg border border-gray-200">
          <p className="font-semibold text-gray-800">{data.name}</p>
          <p className="text-sm text-gray-600">
            <span
              className="inline-block w-3 h-3 rounded-full mr-2"
              style={{ backgroundColor: data.color }}
            ></span>
            Utilisateurs: <span className="font-medium">{data.value}</span>
          </p>
          <p className="text-sm text-gray-600">
            Pourcentage: <span className="font-medium">{data.percentage}%</span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <Card className="border-none shadow-lg">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-gray-800">
          Répartition par Rôles
        </CardTitle>
        <CardDescription className="text-gray-500">
          Distribution des utilisateurs par rôle ({data.total} total)
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={350}>
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={2}
              label={({ name, percentage }) => `${name} (${percentage}%)`}
              labelLine={false}
              dataKey="value"
            >
              {chartData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.color}
                  stroke="#fff"
                  strokeWidth={1}
                />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend
              layout="horizontal"
              verticalAlign="bottom"
              align="center"
              iconType="circle"
              iconSize={10}
              formatter={(value) => (
                <span className="text-gray-600 text-sm">{value}</span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
