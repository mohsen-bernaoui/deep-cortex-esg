import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { formatDistanceToNow } from "date-fns"
import { fr } from "date-fns/locale"
import { formatUserName, getInitials } from "./user-utils"
import type { UserWithInfo } from "./types"

interface ActivityTimelineProps {
  users: UserWithInfo[]
}

export function ActivityTimeline({ users }: ActivityTimelineProps) {
  // Trier par dernière connexion et prendre les 5 plus récents
  const recentUsers = users
    .filter((user) => user.User.LastLogin)
    .sort((a, b) => new Date(b.User.LastLogin!).getTime() - new Date(a.User.LastLogin!).getTime())
    .slice(0, 5)

  return (
    <Card className="p-6">
      <h3 className="text-lg font-medium mb-4">Activité Récente</h3>
      <div className="space-y-4">
        {recentUsers.map((userWithInfo) => {
          const userName = formatUserName(userWithInfo)
          const initials = getInitials(userWithInfo)
          const lastLogin = userWithInfo.User.LastLogin
            ? formatDistanceToNow(new Date(userWithInfo.User.LastLogin), {
                addSuffix: true,
                locale: fr,
              })
            : "Jamais connecté"

          return (
            <div
              key={userWithInfo.User._id}
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors"
            >
              <Avatar className="h-8 w-8">
                <AvatarImage src="/placeholder.svg" />
                <AvatarFallback className="text-xs">{initials}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <p className="text-sm">
                  <span className="font-medium">{userName}</span> s'est connecté
                </p>
                <p className="text-xs text-muted-foreground">{lastLogin}</p>
              </div>
              <div
                className={`w-2 h-2 rounded-full ${
                  userWithInfo.User.Role === "superadmin"
                    ? "bg-red-500"
                    : userWithInfo.User.Role === "owner"
                      ? "bg-blue-500"
                      : userWithInfo.User.Role === "employee"
                        ? "bg-green-500"
                        : "bg-yellow-500"
                }`}
              />
            </div>
          )
        })}

        {recentUsers.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <p>Aucune activité récente</p>
          </div>
        )}
      </div>
    </Card>
  )
}
