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
  ResponsiveContainer,
  Tooltip,
  Legend,
  CartesianGrid,
} from "recharts";
import {
  parseISO,
  format,
  isValid,
  eachDayOfInterval,
  isSameDay,
  startOfDay,
  endOfDay,
} from "date-fns";
import { fr } from "date-fns/locale";

interface CompanyTimelineChartProps {
  data: { total: number; verified: number; data?: any[] };
}

export function CompanyTimelineChart({ data }: CompanyTimelineChartProps) {
  if (!data.data || data.data.length === 0) {
    return (
      <Card className="border-none shadow-lg">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-gray-800">
            Timeline des Entreprises
          </CardTitle>
          <CardDescription className="text-gray-500">
            Aucune donnée disponible
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[300px] flex items-center justify-center text-gray-400">
            Aucune entreprise trouvée
          </div>
        </CardContent>
      </Card>
    );
  }

  // Extract and validate all dates
  const validDates = data.data
    .map(company => {
      const date = parseISO(company.createdAt);
      return isValid(date) ? startOfDay(date) : null;
    })
    .filter(Boolean) as Date[];

  if (validDates.length === 0) {
    return (
      <Card className="border-none shadow-lg">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-gray-800">
            Timeline des Entreprises
          </CardTitle>
          <CardDescription className="text-gray-500">
            Dates invalides
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[300px] flex items-center justify-center text-gray-400">
            Données de dates invalides
          </div>
        </CardContent>
      </Card>
    );
  }

  // Find date range
  const earliestDate = startOfDay(new Date(Math.min(...validDates.map(date => date.getTime()))));
  const latestDate = endOfDay(new Date(Math.max(...validDates.map(date => date.getTime()))));

  // Generate all days in the range
  const allDays = eachDayOfInterval({
    start: earliestDate,
    end: latestDate,
  });

  // Prepare data structure
  const dailyData = allDays.map(day => {
    const dayKey = format(day, "yyyy-MM-dd");
    const dayLabel = format(day, "d MMM", { locale: fr });

    return {
      date: dayKey,
      label: dayLabel,
      newCompanies: 0,
      verifiedCompanies: 0,
      cumulativeTotal: 0,
    };
  });

  // Process company data
  data.data.forEach(company => {
    const createdDate = parseISO(company.createdAt);
    if (isValid(createdDate)) {
      const dayKey = format(createdDate, "yyyy-MM-dd");
      const dayData = dailyData.find(d => d.date === dayKey);
      
      if (dayData) {
        dayData.newCompanies += 1;
        if (company.Verified) {
          dayData.verifiedCompanies += 1;
        }
      }
    }
  });

  // Calculate cumulative values
  let runningTotal = 0;
  const timelineData = dailyData.map(day => {
    runningTotal += day.newCompanies;
    
    return {
      ...day,
      cumulativeTotal: runningTotal,
    };
  });

  // Custom tooltip component
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-4 shadow-lg rounded-lg border border-gray-200">
          <p className="font-semibold text-gray-800">
            {format(new Date(payload[0].payload.date), "EEEE d MMMM yyyy", { locale: fr })}
          </p>
          <div className="grid grid-cols-2 gap-2 mt-2">
            <div className="flex items-center">
              <span className="inline-block w-3 h-3 bg-indigo-500 rounded-full mr-2"></span>
              <span className="text-sm text-gray-600">Nouvelles:</span>
              <span className="font-medium ml-1">{payload[0].value}</span>
            </div>
            <div className="flex items-center">
              <span className="inline-block w-3 h-3 bg-teal-400 rounded-full mr-2"></span>
              <span className="text-sm text-gray-600">Vérifiées:</span>
              <span className="font-medium ml-1">{payload[1].value}</span>
            </div>
            <div className="flex items-center col-span-2">
              <span className="inline-block w-3 h-3 bg-amber-400 rounded-full mr-2"></span>
              <span className="text-sm text-gray-600">Total cumulé:</span>
              <span className="font-medium ml-1">{payload[2].value}</span>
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
          Timeline des Entreprises
        </CardTitle>
        <CardDescription className="text-gray-500">
          Évolution quotidienne du {format(earliestDate, "d MMM yyyy", { locale: fr })} au {format(latestDate, "d MMM yyyy", { locale: fr })}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart
            data={timelineData}
            margin={{ top: 10, right: 30, left: 20, bottom: 20 }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
            
            <XAxis 
              dataKey="label"
              tick={{ fill: '#6b7280', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              tickMargin={10}
              interval={Math.floor(timelineData.length / 10)} // Show ~10 labels
            />
            
            <YAxis 
              tick={{ fill: '#6b7280', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              tickMargin={10}
              width={40}
            />
            
            <Tooltip 
              content={<CustomTooltip />}
              cursor={{ stroke: '#e5e7eb', strokeWidth: 1 }}
            />
            
            <Legend 
              verticalAlign="top"
              height={50}
              iconType="circle"
              iconSize={10}
              formatter={(value) => (
                <span className="text-gray-600 text-sm">
                  {value === 'newCompanies' ? 'Nouvelles' : 
                   value === 'verifiedCompanies' ? 'Vérifiées' : 'Total cumulé'}
                </span>
              )}
            />
            
            <Line
              type="monotone"
              dataKey="newCompanies"
              name="Nouvelles"
              stroke="#6366F1"
              strokeWidth={2}
              dot={{ r: 3 }}
              activeDot={{ r: 6, stroke: '#4338CA', strokeWidth: 2 }}
            />
            
            <Line
              type="monotone"
              dataKey="verifiedCompanies"
              name="Vérifiées"
              stroke="#2DD4BF"
              strokeWidth={2}
              dot={{ r: 3 }}
              activeDot={{ r: 6, stroke: '#0D9488', strokeWidth: 2 }}
            />
            
            <Line
              type="monotone"
              dataKey="cumulativeTotal"
              name="Total cumulé"
              stroke="#F59E0B"
              strokeWidth={2}
              strokeDasharray="4 4"
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}