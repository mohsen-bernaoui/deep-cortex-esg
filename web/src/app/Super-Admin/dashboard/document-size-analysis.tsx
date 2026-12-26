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
import { Badge } from "@/components/ui/badge";

interface DocumentSizeAnalysisProps {
  data: { total: number; validated: number; data?: any[] };
}

export function DocumentSizeAnalysis({ data }: DocumentSizeAnalysisProps) {
  if (!data.data || data.data.length === 0) {
    return (
      <Card className="border-none shadow-lg">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-gray-800">
            Analyse des Tailles de Documents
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

  // Document size analysis
  const sizeRanges = {
    "Très petit (< 100 KB)": { min: 0, max: 100000, count: 0, totalSize: 0 },
    "Petit (100 KB - 1 MB)": {
      min: 100000,
      max: 1000000,
      count: 0,
      totalSize: 0,
    },
    "Moyen (1 MB - 10 MB)": {
      min: 1000000,
      max: 10000000,
      count: 0,
      totalSize: 0,
    },
    "Grand (10 MB - 50 MB)": {
      min: 10000000,
      max: 50000000,
      count: 0,
      totalSize: 0,
    },
    "Très grand (> 50 MB)": {
      min: 50000000,
      max: Number.POSITIVE_INFINITY,
      count: 0,
      totalSize: 0,
    },
  };

  let totalSize = 0;
  let largestDoc = { title: "", size: 0 };
  let smallestDoc = { title: "", size: Number.POSITIVE_INFINITY };

  data.data.forEach((doc: any) => {
    const size = doc.Size || 0;
    totalSize += size;

    if (size > largestDoc.size) {
      largestDoc = { title: doc.Title || "Sans titre", size };
    }
    if (size < smallestDoc.size && size > 0) {
      smallestDoc = { title: doc.Title || "Sans titre", size };
    }

    Object.entries(sizeRanges).forEach(([range, config]) => {
      if (size >= config.min && size < config.max) {
        config.count += 1;
        config.totalSize += size;
      }
    });
  });

  const chartData = Object.entries(sizeRanges).map(([range, config]) => ({
    range,
    count: config.count,
    averageSize:
      config.count > 0
        ? (config.totalSize / config.count / 1024).toFixed(1)
        : 0,
  }));

  const formatSize = (bytes: number) => {
    if (bytes === 0) return "0 B";
    const k = 1024;
    const sizes = ["B", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return (
      Number.parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i]
    );
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white p-4 shadow-lg rounded-lg border border-gray-200">
          <p className="font-semibold text-gray-800">{label}</p>
          <p className="text-sm text-gray-600">
            <span className="inline-block w-3 h-3 bg-indigo-500 rounded-full mr-2"></span>
            Nombre: <span className="font-medium">{data.count}</span>
          </p>
          <p className="text-sm text-gray-600">
            Taille moyenne: <span className="font-medium">{data.averageSize} KB</span>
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
          Analyse des Tailles de Documents
        </CardTitle>
        <CardDescription className="text-gray-500">
          Répartition par taille et statistiques ({data.total} documents)
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Statistics Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-gray-50 p-4 rounded-lg text-center">
              <div className="text-2xl font-bold text-gray-800">
                {formatSize(totalSize)}
              </div>
              <div className="text-sm text-gray-500">Taille totale</div>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg text-center">
              <div className="text-2xl font-bold text-gray-800">
                {formatSize(totalSize / data.total)}
              </div>
              <div className="text-sm text-gray-500">Taille moyenne</div>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg text-center">
              <div className="text-xl font-bold text-gray-800">
                {formatSize(largestDoc.size)}
              </div>
              <div className="text-sm text-gray-500">Plus grand</div>
              <Badge variant="secondary" className="text-xs mt-1">
                {largestDoc.title.length > 15
                  ? largestDoc.title.substring(0, 15) + "..."
                  : largestDoc.title}
              </Badge>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg text-center">
              <div className="text-xl font-bold text-gray-800">
                {formatSize(smallestDoc.size)}
              </div>
              <div className="text-sm text-gray-500">Plus petit</div>
              <Badge variant="secondary" className="text-xs mt-1">
                {smallestDoc.title.length > 15
                  ? smallestDoc.title.substring(0, 15) + "..."
                  : smallestDoc.title}
              </Badge>
            </div>
          </div>

          {/* Chart */}
          <ResponsiveContainer width="100%" height={350}>
            <BarChart
              data={chartData}
              margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis 
                dataKey="range"
                tick={{ fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis 
                tick={{ fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend 
                formatter={(value) => (
                  <span className="text-gray-600 text-sm">
                    {value === 'count' ? 'Nombre de documents' : value}
                  </span>
                )}
              />
              <Bar 
                dataKey="count" 
                name="Nombre de documents" 
                fill="#6366F1"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}