import { Card } from "@/components/ui/card";
import { ChartContainer } from "@/components/ui/chart";
import { Area, AreaChart, ResponsiveContainer, XAxis, YAxis } from "recharts";
import { subDays, format, parseISO, differenceInDays } from "date-fns";
import { fr } from "date-fns/locale";

interface UserRetentionProps {
  users: Array<{
    User: {
      createdAt: string;
      LastLogin?: string;
      Active: boolean;
    };
  }>;
}

export function UserRetention({ users }: UserRetentionProps) {
  // Calculate retention data based on actual user data
  const retentionData = calculateRetentionRates(users);

  return (
    <Card className="p-6">
      <h3 className="text-lg font-medium mb-4">Rétention Utilisateurs</h3>
      <ChartContainer
        config={{
          retention: {
            label: "Taux de Rétention",
            color: "hsl(var(--primary))",
          },
        }}
        className="h-[300px]"
      >
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={retentionData}>
            <defs>
              <linearGradient id="fillRetention" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-retention)"
                  stopOpacity={0.3}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-retention)"
                  stopOpacity={0.1}
                />
              </linearGradient>
            </defs>
            <XAxis dataKey="month" axisLine={false} tickLine={false} />
            <YAxis
              axisLine={false}
              tickLine={false}
              domain={[0, 100]}
              tickFormatter={(value) => `${value}%`}
            />
            <Area
              type="monotone"
              dataKey="retention"
              stroke="var(--color-retention)"
              fillOpacity={1}
              fill="url(#fillRetention)"
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </ChartContainer>
    </Card>
  );
}

function calculateRetentionRates(users: UserRetentionProps["users"]) {
  // Group users by month of signup
  const usersByMonth = users.reduce(
    (acc, user) => {
      const createdAt = parseISO(user.User.createdAt);
      const monthKey = format(createdAt, "yyyy-MM");

      if (!acc[monthKey]) {
        acc[monthKey] = {
          month: format(createdAt, "MMM", { locale: fr }),
          users: [],
          total: 0,
          retained: 0,
        };
      }

      acc[monthKey].users.push(user);
      acc[monthKey].total++;

      // Check if user is retained (has logged in recently and is active)
      if (user.User.Active && user.User.LastLogin) {
        const lastLogin = parseISO(user.User.LastLogin);
        const daysSinceLogin = differenceInDays(new Date(), lastLogin);
        if (daysSinceLogin <= 30) {
          // Considered retained if logged in last 30 days
          acc[monthKey].retained++;
        }
      }

      return acc;
    },
    {} as Record<
      string,
      {
        month: string;
        users: typeof users;
        total: number;
        retained: number;
      }
    >
  );

  // Convert to array and calculate retention rates
  const retentionRates = Object.values(usersByMonth)
    .sort((a, b) => {
      // Sort by month (convert back to date for proper sorting)
      const dateA = new Date(a.users[0].User.createdAt);
      const dateB = new Date(b.users[0].User.createdAt);
      return dateA.getTime() - dateB.getTime();
    })
    .map(({ month, total, retained }) => ({
      month,
      retention: total > 0 ? Math.round((retained / total) * 100) : 0,
    }));

  // If we have less than 2 months, pad with previous months for better visualization
  if (retentionRates.length < 2) {
    const months = [
      "Jan",
      "Fév",
      "Mar",
      "Avr",
      "Mai",
      "Jun",
      "Jul",
      "Aoû",
      "Sep",
      "Oct",
      "Nov",
      "Déc",
    ];
    const currentMonthIndex = new Date().getMonth();

    for (let i = 0; i < 6; i++) {
      const monthIndex = (currentMonthIndex - i + 12) % 12;
      const monthName = months[monthIndex];

      if (!retentionRates.some((item) => item.month === monthName)) {
        retentionRates.unshift({
          month: monthName,
          retention: 0,
        });
      }
    }
  }

  return retentionRates.slice(-8); // Show last 5 months
}
