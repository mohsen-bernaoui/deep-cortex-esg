import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Area,
} from "recharts";
import { Skeleton } from "@/components/ui/skeleton";

interface ActivityChartProps {
  employeeId: string;
}

export default function ActivityChart({ employeeId }: ActivityChartProps) {
  const [activeTab, setActiveTab] = useState("monthly");
  const [isLoading, setIsLoading] = useState(false);
  // Mock data - in a real app, this would come from an API
  const monthlyData = [
    { name: "Jan", value: 12 },
    { name: "Fév", value: 19 },
    { name: "Mar", value: 15 },
    { name: "Avr", value: 22 },
    { name: "Mai", value: 28 },
    { name: "Juin", value: 24 },
  ];

  const weeklyData = [
    { name: "Lun", value: 4 },
    { name: "Mar", value: 7 },
    { name: "Mer", value: 5 },
    { name: "Jeu", value: 8 },
    { name: "Ven", value: 6 },
    { name: "Sam", value: 2 },
    { name: "Dim", value: 1 },
  ];
  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <Skeleton className="h-8 w-40" />
          <Skeleton className="h-4 w-64" />
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <Skeleton className="h-full w-full" />
          </div>
        </CardContent>
      </Card>
    );
  }
  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <CardTitle>Activité</CardTitle>
            <CardDescription>
              Suivi de votre activité professionnelle
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <div className="flex justify-end mb-4">
            <TabsList>
              <TabsTrigger value="weekly">Hebdomadaire</TabsTrigger>
              <TabsTrigger value="monthly">Mensuelle</TabsTrigger>
            </TabsList>
          </div>

          <div className="h-80">
            <TabsContent value="monthly" className="mt-0 h-full">
              <ResponsiveContainer width="100%" height={400}>
                <BarChart
                  data={monthlyData}
                  margin={{ top: 20, right: 20, left: 20, bottom: 60 }}
                >
                  <defs>
                    <linearGradient id="colorBar" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.8} />
                      <stop
                        offset="95%"
                        stopColor="#6366f1"
                        stopOpacity={0.2}
                      />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#f3f4f6"
                  />
                  <XAxis
                    dataKey="name"
                    tick={{ fill: "#6b7280" }}
                    axisLine={false}
                    tickLine={false}
                    angle={-45}
                    textAnchor="end"
                    height={50}
                  />
                  <YAxis
                    tick={{ fill: "#6b7280" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      background: "rgba(255, 255, 255, 0.96)",
                      border: "1px solid #e5e7eb",
                      borderRadius: "0.5rem",
                      boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                    }}
                    formatter={(value) => [`${value} tasks`, "Activity"]}
                    labelFormatter={(label) => `Month: ${label}`}
                  />
                  <Bar
                    dataKey="value"
                    fill="url(#colorBar)"
                    radius={[6, 6, 0, 0]}
                    barSize={30}
                  />
                </BarChart>
              </ResponsiveContainer>
            </TabsContent>

            <TabsContent value="weekly" className="mt-0 h-full">
              <ResponsiveContainer width="100%" height={400}>
                <LineChart
                  data={weeklyData}
                  margin={{ top: 20, right: 20, left: 20, bottom: 60 }}
                >
                  <defs>
                    <linearGradient id="colorLine" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#f3f4f6"
                  />
                  <XAxis
                    dataKey="name"
                    tick={{ fill: "#6b7280" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: "#6b7280" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      background: "rgba(255, 255, 255, 0.96)",
                      border: "1px solid #e5e7eb",
                      borderRadius: "0.5rem",
                      boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                    }}
                    formatter={(value) => [`${value} tasks`, "Activity"]}
                    labelFormatter={(label) => `Day: ${label}`}
                  />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="url(#colorLine)"
                    strokeWidth={3}
                    dot={{
                      fill: "#8b5cf6",
                      stroke: "#fff",
                      strokeWidth: 2,
                      r: 5,
                    }}
                    activeDot={{
                      r: 8,
                      stroke: "#fff",
                      strokeWidth: 2,
                      fill: "#7c3aed",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="value"
                    fill="url(#colorLine)"
                    strokeWidth={0}
                    opacity={0.3}
                  />
                </LineChart>
              </ResponsiveContainer>
            </TabsContent>
          </div>
        </Tabs>
      </CardContent>
    </Card>
  );
}
