import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

interface UserStatsProps {
  stats: {
    totalUsers: number
    activeUsers: number
    pendingUsers: number
    adminUsers: number
  }
}

export function UserStats({ stats }: UserStatsProps) {
  const metrics = [
    {
      label: "Utilisateurs Actifs",
      value: stats.activeUsers,
      total: stats.totalUsers,
      color: "bg-green-500",
    },
    {
      label: "Utilisateurs En Attente",
      value: stats.pendingUsers,
      total: stats.totalUsers,
      color: "bg-yellow-500",
    },
    {
      label: "Administrateurs",
      value: stats.adminUsers,
      total: stats.totalUsers,
      color: "bg-blue-500",
    },
    {
      label: "Taux de Complétion Profil",
      value: Math.round(stats.totalUsers * 0.78),
      total: stats.totalUsers,
      color: "bg-purple-500",
    },
  ]

  return (
    <Card className="p-6">
      <h3 className="text-lg font-medium mb-4">Statistiques Utilisateurs</h3>
      <div className="space-y-6">
        {metrics.map((metric, index) => (
          <div key={index} className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">{metric.label}</span>
              <span className="text-sm text-muted-foreground">
                {metric.value} / {metric.total} ({Math.round((metric.value / metric.total) * 100)}%)
              </span>
            </div>
            <Progress value={(metric.value / metric.total) * 100} className={`h-2 ${metric.color}`} />
          </div>
        ))}
      </div>
    </Card>
  )
}
