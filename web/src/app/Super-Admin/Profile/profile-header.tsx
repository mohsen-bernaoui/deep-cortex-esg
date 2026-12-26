"use client"

import { User, Crown } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Skeleton } from "@/components/ui/skeleton"
import { Badge } from "@/components/ui/badge"

interface ProfileHeaderProps {
  user?: {
    Email?: string
    Role?: string
    Active?: boolean
  }
  activeTab: "personal" | "system" | "permissions"
  onTabChange: (tab: "personal" | "system" | "permissions") => void
  isLoading?: boolean
}

export function ProfileHeader({ user, activeTab, onTabChange, isLoading = false }: ProfileHeaderProps) {
  if (isLoading) {
    return (
      <div className="w-full">
        <div className="flex flex-col items-center text-center space-y-8 py-8">
          <Skeleton className="h-32 w-32 rounded-full" />
          <div className="space-y-4">
            <Skeleton className="h-10 w-64" />
            <Skeleton className="h-6 w-48" />
            <Skeleton className="h-5 w-32" />
          </div>
          <Skeleton className="h-12 w-96" />
        </div>
      </div>
    )
  }

  const getInitials = (email?: string) => {
    if (!email) return "U"
    return email.substring(0, 2).toUpperCase()
  }

  const getRoleIcon = (role?: string) => {
    if (role?.toLowerCase().includes("admin")) {
      return <Crown className="h-5 w-5 text-muted-foreground" />
    }
    return <User className="h-5 w-5 text-muted-foreground" />
  }

  return (
    <div className="w-full">
      <div className="flex flex-col items-center text-center space-y-8 py-8">
        <div className="relative">
          <Avatar className="h-32 w-32 border shadow-sm">
            <AvatarImage src="/placeholder-user.jpg" alt="Photo de profil" />
            <AvatarFallback className="text-3xl font-medium">{getInitials(user?.Email)}</AvatarFallback>
          </Avatar>
          <div className="absolute -bottom-2 -right-2 bg-background rounded-full p-2 shadow-sm border">
            {getRoleIcon(user?.Role)}
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-center gap-4">
            <h1 className="text-4xl font-light tracking-tight">Mon Profil</h1>
            {user?.Active ? (
              <Badge variant="outline" className="font-medium">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                Actif
              </Badge>
            ) : (
              <Badge variant="outline" className="font-medium">
                <div className="w-2 h-2 bg-red-500 rounded-full mr-2"></div>
                Inactif
              </Badge>
            )}
          </div>

          <p className="text-xl text-muted-foreground font-normal">{user?.Email}</p>

          <div className="flex items-center justify-center gap-2 text-muted-foreground">
            {getRoleIcon(user?.Role)}
            <span className="font-medium">{user?.Role || "Utilisateur"}</span>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={(v) => onTabChange(v as any)} className="w-full max-w-3xl">
          <TabsList className="grid w-full grid-cols-3 p-1 h-12">
            <TabsTrigger value="personal" className="font-medium text-sm">
              Informations Personnelles
            </TabsTrigger>
            <TabsTrigger value="system" className="font-medium text-sm">
              Informations Système
            </TabsTrigger>
            <TabsTrigger value="permissions" className="font-medium text-sm">
              Permissions
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>
    </div>
  )
}
