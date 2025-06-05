"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, Activity, FileText, Building } from "lucide-react"
import { format, parseISO, isValid } from "date-fns"
import { fr } from "date-fns/locale"

interface ActivityHeatmapProps {
  data: {
    users: { total: number; active: number; data?: any[] }
    companies: { total: number; verified: number; data?: any[] }
    documents: { total: number; validated: number; data?: any[] }
    employees: { total: number; active: number; data?: any[] }
  }
}

export function ActivityHeatmap({ data }: ActivityHeatmapProps) {
  // Analyser les vraies données d'activité
  const getRecentActivities = () => {
    const activities: any[] = []

    // Activités des utilisateurs
    if (data.users.data) {
      data.users.data.slice(0, 3).forEach((user: any) => {
        if (user.User.LastLogin) {
          const loginDate = parseISO(user.User.LastLogin)
          if (isValid(loginDate)) {
            activities.push({
              action: "Connexion utilisateur",
              user: user.UserInformation
                ? `${user.UserInformation.Firstname} ${user.UserInformation.Lastname}`
                : user.User.Email,
              time: format(loginDate, "dd/MM/yyyy à HH:mm", { locale: fr }),
              type: "user",
              timestamp: loginDate.getTime(),
            })
          }
        }
      })
    }

    // Activités des entreprises
    if (data.companies.data) {
      data.companies.data.slice(0, 2).forEach((company: any) => {
        const createdDate = parseISO(company.createdAt)
        if (isValid(createdDate)) {
          activities.push({
            action: company.Verified ? "Entreprise vérifiée" : "Nouvelle entreprise",
            user: company.CompanyInformation?.CompanyName || "Entreprise",
            time: format(createdDate, "dd/MM/yyyy à HH:mm", { locale: fr }),
            type: "company",
            timestamp: createdDate.getTime(),
          })
        }
      })
    }

    // Activités des documents
    if (data.documents.data) {
      data.documents.data.slice(0, 3).forEach((document: any) => {
        const createdDate = parseISO(document.createdAt)
        if (isValid(createdDate)) {
          activities.push({
            action: document.Validated ? "Document validé" : "Document uploadé",
            user: document.Title || "Document",
            time: format(createdDate, "dd/MM/yyyy à HH:mm", { locale: fr }),
            type: "document",
            timestamp: createdDate.getTime(),
          })
        }
      })
    }

    return activities.sort((a, b) => b.timestamp - a.timestamp).slice(0, 8)
  }

  const recentActivities = getRecentActivities()

  // Calculer les statistiques réelles
  const todayConnections =
    data.users.data?.filter((user: any) => {
      if (!user.User.LastLogin) return false
      const loginDate = parseISO(user.User.LastLogin)
      const today = new Date()
      return (
        isValid(loginDate) &&
        loginDate.getDate() === today.getDate() &&
        loginDate.getMonth() === today.getMonth() &&
        loginDate.getFullYear() === today.getFullYear()
      )
    }).length || 0

  const todayDocuments =
    data.documents.data?.filter((doc: any) => {
      const createdDate = parseISO(doc.createdAt)
      const today = new Date()
      return (
        isValid(createdDate) &&
        createdDate.getDate() === today.getDate() &&
        createdDate.getMonth() === today.getMonth() &&
        createdDate.getFullYear() === today.getFullYear()
      )
    }).length || 0

  const recentStats = [
    {
      title: "Connexions Aujourd'hui",
      value: todayConnections,
      icon: Users,
      change: `${todayConnections} utilisateurs`,
      positive: true,
    },
    {
      title: "Documents Uploadés Aujourd'hui",
      value: todayDocuments,
      icon: FileText,
      change: `${todayDocuments} nouveaux`,
      positive: true,
    },
    {
      title: "Entreprises Actives",
      value: data.companies.total,
      icon: Building,
      change: `${data.companies.verified} vérifiées`,
      positive: true,
    },
    {
      title: "Taux d'Activité Global",
      value: `${((data.users.active / Math.max(data.users.total, 1)) * 100).toFixed(1)}%`,
      icon: Activity,
      change: "Utilisateurs actifs",
      positive: true,
    },
  ]

  return (
    <div className="space-y-6">
      {/* Statistiques d'activité réelles */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {recentStats.map((stat, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                <Badge variant="outline" className="text-xs">
                  {stat.change}
                </Badge>
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Activité en temps réel avec vraies données */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Activité Récente</CardTitle>
            <CardDescription>Actions récentes basées sur les vraies données</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentActivities.length > 0 ? (
                recentActivities.map((activity, index) => (
                  <div key={index} className="flex items-center justify-between p-2 rounded-lg bg-muted/50">
                    <div className="flex items-center space-x-2">
                      <div
                        className={`w-2 h-2 rounded-full ${
                          activity.type === "user"
                            ? "bg-blue-500"
                            : activity.type === "company"
                              ? "bg-green-500"
                              : "bg-orange-500"
                        }`}
                      />
                      <div>
                        <span className="text-sm font-medium">{activity.action}</span>
                        <p className="text-xs text-muted-foreground">{activity.user}</p>
                      </div>
                    </div>
                    <span className="text-xs text-muted-foreground">{activity.time}</span>
                  </div>
                ))
              ) : (
                <div className="text-center py-4 text-muted-foreground">Aucune activité récente</div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Métriques de Performance</CardTitle>
            <CardDescription>Indicateurs basés sur les données réelles</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Taux de Vérification Entreprises</span>
                <Badge variant="default">
                  {((data.companies.verified / Math.max(data.companies.total, 1)) * 100).toFixed(1)}%
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Documents Validés</span>
                <Badge variant="default">
                  {((data.documents.validated / Math.max(data.documents.total, 1)) * 100).toFixed(1)}%
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Utilisateurs Actifs</span>
                <Badge variant="default">
                  {((data.users.active / Math.max(data.users.total, 1)) * 100).toFixed(1)}%
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Employés Actifs</span>
                <Badge variant="secondary">
                  {((data.employees.active / Math.max(data.employees.total, 1)) * 100).toFixed(1)}%
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
