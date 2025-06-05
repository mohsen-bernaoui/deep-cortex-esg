"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Bar,
  BarChart,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  Legend,
  CartesianGrid,
} from "recharts";

interface DocumentStatusChartProps {
  data: { total: number; validated: number; data?: any[] };
}

export function DocumentStatusChart({ data }: DocumentStatusChartProps) {
  if (!data.data || data.data.length === 0) {
    return (
      <Card className="border-none shadow-lg">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-gray-800">
            Documents par Catégorie
          </CardTitle>
          <CardDescription className="text-gray-500">
            Aucune donnée disponible
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[300px] flex items-center justify-center text-gray-400">
            Aucun document trouvé
          </div>
        </CardContent>
      </Card>
    );
  }

  // Document categories analysis
  const categories = data.data.reduce((acc: any, doc: any) => {
    const category = doc.Category || "Non catégorisé";
    if (!acc[category]) {
      acc[category] = { total: 0, validated: 0 };
    }
    acc[category].total += 1;
    if (doc.Validated) {
      acc[category].validated += 1;
    }
    return acc;
  }, {});

  const chartData = Object.entries(categories).map(
    ([category, stats]: [string, any]) => ({
      categorie: category,
      total: stats.total,
      valides: stats.validated,
      nonValides: stats.total - stats.validated,
      taux:
        stats.total > 0
          ? ((stats.validated / stats.total) * 100).toFixed(1)
          : 0,
    })
  );

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-4 shadow-lg rounded-lg border border-gray-200">
          <p className="font-semibold text-gray-800">{label}</p>
          <div className="grid grid-cols-2 gap-2 mt-2">
            <div className="flex items-center">
              <span className="inline-block w-3 h-3 bg-indigo-500 rounded-full mr-2"></span>
              <span className="text-sm text-gray-600">Total:</span>
              <span className="font-medium ml-1">{payload[0].value}</span>
            </div>
            <div className="flex items-center">
              <span className="inline-block w-3 h-3 bg-teal-400 rounded-full mr-2"></span>
              <span className="text-sm text-gray-600">Validés:</span>
              <span className="font-medium ml-1">{payload[1].value}</span>
            </div>
            <div className="flex items-center">
              <span className="inline-block w-3 h-3 bg-rose-400 rounded-full mr-2"></span>
              <span className="text-sm text-gray-600">Non validés:</span>
              <span className="font-medium ml-1">{payload[2].value}</span>
            </div>
            <div className="col-span-2 mt-1">
              <p className="text-xs text-gray-500">
                Taux de validation: {payload[0].payload.taux}%
              </p>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <Card className="border-none shadow-lg">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-gray-800">
          Documents par Catégorie
        </CardTitle>
        <CardDescription className="text-gray-500">
          Répartition et validation des documents ({data.total} total)
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart
            data={chartData}
            margin={{ top: 20, right: 30, left: 20, bottom: 80 }}
            layout="vertical"
          >
            <CartesianGrid
              strokeDasharray="3 3"
              horizontal={true}
              vertical={false}
              stroke="#f0f0f0"
            />
            <XAxis type="number" />
            <YAxis
              dataKey="categorie"
              type="category"
              width={150}
              tick={{ fontSize: 12 }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              verticalAlign="top"
              formatter={(value) => (
                <span className="text-gray-600 text-sm">
                  {value === "total"
                    ? "Total"
                    : value === "valides"
                    ? "Validés"
                    : "Non validés"}
                </span>
              )}
            />
            <Bar
              dataKey="total"
              name="Total"
              fill="#6366F1"
              radius={[0, 4, 4, 0]}
            />
            <Bar
              dataKey="valides"
              name="Validés"
              fill="#2DD4BF"
              radius={[0, 4, 4, 0]}
            />
            <Bar
              dataKey="nonValides"
              name="Non validés"
              fill="#F43F5E"
              radius={[0, 4, 4, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
