"use client"

import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { CalendarClock, Mail, Shield, User } from "lucide-react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"

interface SystemInfoTabProps {
  profileData: any
  userId: string
}

export function SystemInfoTab({ profileData, userId }: SystemInfoTabProps) {
  const formatDate = (dateString?: string) => {
    if (!dateString) return "Jamais"
    return new Date(dateString).toLocaleString("fr-FR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  return (
    <div className="w-full max-w-4xl mx-auto">
      <Card className="shadow-sm">
        <CardHeader>
          <h2 className="text-2xl font-light">Informations Système</h2>
        </CardHeader>

        <CardContent className="space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-muted rounded-lg border">
                  <User className="h-5 w-5 text-muted-foreground" />
                </div>
                <Label className="text-sm font-medium text-muted-foreground">ID Utilisateur</Label>
              </div>
              <div className="bg-muted/50 p-4 rounded-lg border">
                <p className="font-mono text-sm break-all">{userId}</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-muted rounded-lg border">
                  <Mail className="h-5 w-5 text-muted-foreground" />
                </div>
                <Label className="text-sm font-medium text-muted-foreground">Email</Label>
              </div>
              <div className="bg-muted/50 p-4 rounded-lg border">
                <p className="font-normal">{profileData?.User?.Email || "Non renseigné"}</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-muted rounded-lg border">
                  <Shield className="h-5 w-5 text-muted-foreground" />
                </div>
                <Label className="text-sm font-medium text-muted-foreground">Rôle</Label>
              </div>
              <Badge variant="outline" className="px-4 py-2 text-sm font-medium">
                {profileData?.User?.Role || "Non défini"}
              </Badge>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-muted rounded-lg border">
                  <CalendarClock className="h-5 w-5 text-muted-foreground" />
                </div>
                <Label className="text-sm font-medium text-muted-foreground">Dernière Connexion</Label>
              </div>
              <div className="bg-muted/50 p-4 rounded-lg border">
                <p className="font-normal">{formatDate(profileData?.User?.LastLogin)}</p>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t">
            <h3 className="text-xl font-light mb-8">Historique des activités</h3>
            <div className="bg-muted/30 p-12 rounded-xl text-center border">
              <div className="text-muted-foreground mb-4">
                <CalendarClock className="h-12 w-12 mx-auto" />
              </div>
              <p className="text-muted-foreground font-medium text-lg">Aucune activité récente à afficher</p>
              <p className="text-sm text-muted-foreground mt-2">Les activités apparaîtront ici une fois disponibles</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
