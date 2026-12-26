"use client"

import { PersonalInfoTab } from "./tabs/personal-info-tab"
import { SystemInfoTab } from "./tabs/system-info-tab"
import { PermissionsTab } from "./tabs/permissions-tab"

interface ProfileContentProps {
  profileData: any
  userId: string
  activeTab: "personal" | "system" | "permissions"
}

export function ProfileContent({ profileData, userId, activeTab }: ProfileContentProps) {
  return (
    <div className="space-y-6">
      {activeTab === "personal" && <PersonalInfoTab profileData={profileData} userId={userId} />}

      {activeTab === "system" && <SystemInfoTab profileData={profileData} userId={userId} />}

      {activeTab === "permissions" && <PermissionsTab permissions={profileData?.SuperAdmin} />}
    </div>
  )
}
