"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  XAxis,
  YAxis,
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  Legend,
  CartesianGrid,
} from "recharts";
import { parseISO, format, isValid, eachDayOfInterval } from "date-fns";
import { fr } from "date-fns/locale";

interface UserGrowthChartProps {
  data: { total: number; active: number; data?: any[] };
}

export function UserGrowthChart({ data }: UserGrowthChartProps) {
  if (!data.data || data.data.length === 0) {
    return (
      <Card className="border-none shadow-lg">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-gray-800">
            Croissance des Utilisateurs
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

  // Extract and validate all dates
  const validDates = data.data
    .map((user) => {
      const date = parseISO(user.User.createdAt);
      return isValid(date) ? date : null;
    })
    .filter(Boolean) as Date[];

  if (validDates.length === 0) {
    return (
      <Card className="border-none shadow-lg">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-gray-800">
            Croissance des Utilisateurs
          </CardTitle>
          <CardDescription className="text-gray-500">
            Aucune donnée valide disponible
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[300px] flex items-center justify-center text-gray-400">
            Aucune date valide trouvée
          </div>
        </CardContent>
      </Card>
    );
  }

  // Find date range
  const earliestDate = new Date(
    Math.min(...validDates.map((date) => date.getTime()))
  );
  const latestDate = new Date(
    Math.max(...validDates.map((date) => date.getTime()))
  );

  // Generate all days in the range
  const allDays = eachDayOfInterval({
    start: earliestDate,
    end: latestDate,
  });

  // Prepare data structure
  const dailyData = allDays.map((day) => {
    const dayKey = format(day, "yyyy-MM-dd");
    const dayLabel = format(day, "d MMM", { locale: fr });

    return {
      date: dayKey,
      label: dayLabel,
      totalUsers: 0,
      activeUsers: 0,
      cumulativeTotal: 0,
      cumulativeActive: 0,
    };
  });

  // Process user data
  data.data.forEach((user) => {
    const createdDate = parseISO(user.User.createdAt);
    if (isValid(createdDate)) {
      const dateKey = format(createdDate, "yyyy-MM-dd");
      const dayData = dailyData.find((d) => d.date === dateKey);

      if (dayData) {
        dayData.totalUsers += 1;
        if (user.User.Active) {
          dayData.activeUsers += 1;
        }
      }
    }
  });

  // Calculate cumulative values
  let runningTotal = 0;
  let runningActive = 0;
  const growthData = dailyData.map((day) => {
    runningTotal += day.totalUsers;
    runningActive += day.activeUsers;

    return {
      ...day,
      cumulativeTotal: runningTotal,
      cumulativeActive: runningActive,
    };
  });

  // Custom tooltip component
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-4 shadow-lg rounded-lg border border-gray-200">
          <p className="font-semibold text-gray-800">
            {format(new Date(payload[0].payload.date), "EEEE d MMMM yyyy", {
              locale: fr,
            })}
          </p>
          <p className="text-sm text-gray-600 mt-1">
            <span className="inline-block w-3 h-3 bg-indigo-500 rounded-full mr-2"></span>
            Total: <span className="font-medium">{payload[0].value}</span>
          </p>
          <p className="text-sm text-gray-600">
            <span className="inline-block w-3 h-3 bg-teal-400 rounded-full mr-2"></span>
            Actifs: <span className="font-medium">{payload[1].value}</span>
          </p>
          <p className="text-xs text-gray-500 mt-2">
            {payload[0].payload.totalUsers} nouveaux utilisateurs ce jour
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
          Croissance des Utilisateurs
        </CardTitle>
        <CardDescription className="text-gray-500">
          Évolution quotidienne du{" "}
          {format(earliestDate, "d MMM yyyy", { locale: fr })} au{" "}
          {format(latestDate, "d MMM yyyy", { locale: fr })}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={400}>
          <AreaChart
            data={growthData}
            margin={{ top: 10, right: 30, left: 20, bottom: 20 }}
          >
            <defs>
              <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366F1" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#6366F1" stopOpacity={0.1} />
              </linearGradient>
              <linearGradient id="colorActive" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#2DD4BF" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#2DD4BF" stopOpacity={0.1} />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#f0f0f0"
            />

            <XAxis
              dataKey="label"
              tick={{ fill: "#6b7280", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              tickMargin={10}
              interval={Math.floor(growthData.length / 10)} // Show ~10 labels
            />

            <YAxis
              tick={{ fill: "#6b7280", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              tickMargin={10}
              width={40}
            />

            <Tooltip
              content={<CustomTooltip />}
              cursor={{ stroke: "#e5e7eb", strokeWidth: 1 }}
            />

            <Legend
              verticalAlign="top"
              height={50}
              iconType="circle"
              iconSize={10}
              formatter={(value) => (
                <span className="text-gray-600 text-sm">
                  {value === "cumulativeTotal"
                    ? "Total cumulé"
                    : "Actifs cumulés"}
                </span>
              )}
            />

            <Area
              type="monotone"
              dataKey="cumulativeTotal"
              name="Total cumulé"
              stroke="#6366F1"
              fillOpacity={1}
              fill="url(#colorTotal)"
              activeDot={{ r: 6, stroke: "#4338CA", strokeWidth: 2 }}
            />

            <Area
              type="monotone"
              dataKey="cumulativeActive"
              name="Actifs cumulés"
              stroke="#2DD4BF"
              fillOpacity={1}
              fill="url(#colorActive)"
              activeDot={{ r: 6, stroke: "#0D9488", strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
