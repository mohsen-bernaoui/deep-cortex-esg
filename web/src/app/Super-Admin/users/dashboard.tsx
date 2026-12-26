"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { ChartContainer } from "@/components/ui/chart";
import { cn } from "@/lib/utils";
import {
  Area,
  AreaChart,
  XAxis,
  ResponsiveContainer,
  BarChart,
  Bar,
  YAxis,
  LineChart,
  Line,
} from "recharts";
import { UserStats } from "./user-stats";
import { RoleDistribution } from "./role-distribution";
import { ActivityTimeline } from "./activity-timeline";
import { GeographicDistribution } from "./geographic-distribution";
import { UserGrowth } from "./user-growth";

import { UserRetention } from "./user-retention";
import { useListAllUsers } from "@/Hooks/Service/Super Admin/Use-User";
import { calculateUserStats } from "./user-utils";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const { data: usersData, isLoading } = useListAllUsers({ limit: 100 });

  const stats = usersData ? calculateUserStats(usersData.data) : null;

  if (isLoading || !stats) {
    return (
      <div className="flex items-center justify-center h-screen">
        Chargement...
      </div>
    );
  }

  // Generate data for the summary cards based on real stats
  const summaryData = [
    {
      name: "Utilisateurs Totaux",
      value: stats.totalUsers.toString(),
      change: `+${stats.newUsersThisMonth}`,
      percentageChange: `${Math.round(
        (stats.newUsersThisMonth / stats.totalUsers) * 100
      )}%`,
      changeType: stats.newUsersThisMonth > 0 ? "positive" : "negative",
      data: stats.monthlyGrowth.map((item) => ({
        date: item.month,
        value: item.users,
      })),
    },
    {
      name: "Taux d'Activité",
      value: `${Math.round((stats.activeUsers / stats.totalUsers) * 100)}%`,
      change: "", // Not enough data to calculate change
      percentageChange: "", // Not enough data to calculate percentage change
      changeType: "neutral",
      data: stats.weeklyActivity.map((item, index) => ({
        date: item.day,
        value: item.connections,
      })),
    },
    {
      name: "Admins",
      value: stats.adminUsers.toString(),
      change: "", // Not enough data to calculate change
      percentageChange: `${Math.round(
        (stats.adminUsers / stats.totalUsers) * 100
      )}%`,
      changeType: "neutral",
      data: stats.monthlyGrowth.map((item) => ({
        date: item.month,
        value: Math.floor((stats.adminUsers * item.users) / stats.totalUsers),
      })),
    },
  ];

  const sanitizeName = (name: string) => {
    return name
      .replace(/\s+/g, "-")
      .replace(/[^a-zA-Z0-9-]/g, "_")
      .toLowerCase();
  };

  // Prepare activity data for charts
  const hourlyActivity = Array.from({ length: 24 }, (_, i) => {
    const hour = `${i}h`;
    const hourUsers = usersData.data.filter((user) => {
      if (!user.User.LastLogin) return false;
      const loginHour = new Date(user.User.LastLogin).getHours();
      return loginHour === i;
    }).length;
    return { hour, users: hourUsers };
  });

  const dailyActivity = stats.weeklyActivity.map((item) => ({
    day: item.day,
    logins: item.connections,
  }));

  return (
    <div className="container mx-auto px-4 py-6 max-w-7xl">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold mb-2">Tableau de Bord</h1>
        <p className="text-muted-foreground">
          Vue d'ensemble de votre plateforme
        </p>
      </div>

      {/* Cartes de statistiques en en-tête */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {summaryData.map((item) => {
          const sanitizedName = sanitizeName(item.name);
          const gradientId = `gradient-${sanitizedName}`;

          const color =
            item.changeType === "positive"
              ? "hsl(142.1 76.2% 36.3%)"
              : item.changeType === "negative"
              ? "hsl(0 72.2% 50.6%)"
              : "hsl(var(--primary))";

          return (
            <Card key={item.name} className="p-0">
              <CardContent className="p-4 pb-0">
                <div>
                  <dt className="text-sm font-medium text-foreground">
                    {item.name}
                  </dt>
                  <div className="flex items-baseline justify-between">
                    <dd className="text-2xl font-semibold">{item.value}</dd>
                    {item.change && (
                      <dd className="flex items-center space-x-1 text-sm">
                        <span className="font-medium text-foreground">
                          {item.change}
                        </span>
                        {item.percentageChange && (
                          <span
                            className={cn(
                              item.changeType === "positive"
                                ? "text-green-600 dark:text-green-500"
                                : "text-red-600 dark:text-red-500"
                            )}
                          >
                            ({item.percentageChange})
                          </span>
                        )}
                      </dd>
                    )}
                  </div>
                </div>

                <div className="mt-2 h-16 overflow-hidden">
                  <ChartContainer
                    className="w-full h-full"
                    config={{
                      value: {
                        label: item.name,
                        color: color,
                      },
                    }}
                  >
                    <AreaChart data={item.data}>
                      <defs>
                        <linearGradient
                          id={gradientId}
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="5%"
                            stopColor={color}
                            stopOpacity={0.3}
                          />
                          <stop
                            offset="95%"
                            stopColor={color}
                            stopOpacity={0}
                          />
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="date" hide={true} />
                      <Area
                        dataKey="value"
                        stroke={color}
                        fill={`url(#${gradientId})`}
                        fillOpacity={0.4}
                        strokeWidth={1.5}
                        type="monotone"
                      />
                    </AreaChart>
                  </ChartContainer>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Onglets */}
      <Tabs
        defaultValue="overview"
        value={activeTab}
        onValueChange={setActiveTab}
        className="w-full"
      >
        <TabsList className="grid grid-cols-4 mb-8">
          <TabsTrigger value="overview">Vue d'ensemble</TabsTrigger>
          <TabsTrigger value="users">Utilisateurs</TabsTrigger>
          <TabsTrigger value="activity">Activité</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <UserStats stats={stats} />
            <RoleDistribution data={stats.roleDistribution} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <UserGrowth data={stats.dailyGrowth} />
            <GeographicDistribution data={stats.countries} />
          </div>
        </TabsContent>

        <TabsContent value="users" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <UserRetention users={usersData.data} />
            <ActivityTimeline users={usersData.data} />
          </div>
        </TabsContent>

        <TabsContent value="activity" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-6">
              <h3 className="text-lg font-medium mb-4">Activité par Heure</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={hourlyActivity}>
                  <XAxis dataKey="hour" />
                  <YAxis />
                  <Bar
                    dataKey="users"
                    fill="hsl(var(--primary))"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </Card>
            <Card className="p-6">
              <h3 className="text-lg font-medium mb-4">Connexions par Jour</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={dailyActivity}>
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Line
                    type="monotone"
                    dataKey="logins"
                    stroke="hsl(var(--primary))"
                    strokeWidth={2}
                  />
                </LineChart>
              </ResponsiveContainer>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <UserGrowth data={stats.monthlyGrowth} />
            <Card className="p-6">
              <h3 className="text-lg font-medium mb-4">
                Répartition des Rôles
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart
                  data={[
                    { role: "Admin", count: stats.adminUsers },
                    { role: "Employé", count: stats.roleDistribution.employee },
                    { role: "En attente", count: stats.pendingUsers },
                  ]}
                >
                  <XAxis dataKey="role" />
                  <YAxis />
                  <Bar
                    dataKey="count"
                    fill="hsl(var(--primary))"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
