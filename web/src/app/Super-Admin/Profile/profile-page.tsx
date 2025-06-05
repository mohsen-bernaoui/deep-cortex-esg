"use client"

import { useState } from "react"
import { UserId } from "@/LocalStorageUtils/Local Storage Utils"
import { useGetProfile } from "@/Hooks/Service/Super Admin/Use-Profile"
import { ProfileHeader } from "./profile-header"
import { ProfileContent } from "./profile-content"
import { ProfileSkeleton } from "./profile-skeleton"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { AlertCircle } from "lucide-react"

export default function ProfilePage() {
  const userId = UserId()
  const { data: profileData, isLoading, error } = useGetProfile(userId || "")
  const [activeTab, setActiveTab] = useState<"personal" | "system" | "permissions">("personal")

  if (!userId) {
    return (
      <div className="min-h-screen">
        <div className="flex items-center justify-center min-h-screen p-6">
          <div className="w-full max-w-md">
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Erreur d'authentification</AlertTitle>
              <AlertDescription>Impossible de récupérer l'ID utilisateur. Veuillez vous reconnecter.</AlertDescription>
            </Alert>
          </div>
        </div>
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="min-h-screen">
        <div className="w-full px-6 py-12 space-y-12">
          <ProfileHeader isLoading={true} />
          <ProfileSkeleton />
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen">
        <div className="flex items-center justify-center min-h-screen p-6">
          <div className="w-full max-w-md">
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Erreur</AlertTitle>
              <AlertDescription>
                Une erreur est survenue lors du chargement de votre profil. Veuillez réessayer plus tard.
              </AlertDescription>
            </Alert>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <div className="w-full px-6 py-12 space-y-12">
        <ProfileHeader user={profileData?.User} activeTab={activeTab} onTabChange={setActiveTab} />
        <ProfileContent profileData={profileData} userId={userId} activeTab={activeTab} />
      </div>
    </div>
  )
}
