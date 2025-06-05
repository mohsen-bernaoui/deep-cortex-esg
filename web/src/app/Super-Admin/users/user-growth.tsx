import { Card } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { Area, AreaChart, ResponsiveContainer, XAxis, YAxis } from "recharts";

interface UserGrowthProps {
  data: Array<{
    month: string;
    users: number;
    newUsers: number;
  }>;
}

export function UserGrowth({ data }: UserGrowthProps) {
  return (
    <Card className="p-6">
      <h3 className="text-lg font-medium mb-4">Croissance des Utilisateurs</h3>
      <ChartContainer
        config={{
          users: {
            label: "Utilisateurs Totaux",
            color: "#0A84FF", // iOS blue
          },
          newUsers: {
            label: "Nouveaux Utilisateurs",
            color: "#30D158", // iOS green
          },
        }}
        className="h-[300px]"
      >
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="fillUsers" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-users)"
                  stopOpacity={0.3}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-users)"
                  stopOpacity={0.1}
                />
              </linearGradient>
              <linearGradient id="fillNewUsers" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-newUsers)"
                  stopOpacity={0.3}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-newUsers)"
                  stopOpacity={0.1}
                />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12 }}
            />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Area
              type="monotone"
              dataKey="users"
              stroke="var(--color-users)"
              fillOpacity={1}
              fill="url(#fillUsers)"
              strokeWidth={2}
            />
            <Area
              type="monotone"
              dataKey="newUsers"
              stroke="var(--color-newUsers)"
              fillOpacity={1}
              fill="url(#fillNewUsers)"
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </ChartContainer>
    </Card>
  );
}
