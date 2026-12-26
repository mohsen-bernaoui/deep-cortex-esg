"use client"

import { CheckCircle, XCircle } from "lucide-react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Card, CardContent, CardHeader } from "@/components/ui/card"

interface Permission {
  delete: boolean
  archive: boolean
  promote?: boolean
  demote?: boolean
  verify?: boolean
}

interface SuperadminPermissions {
  Users: Permission
  Companies: Permission
  Documents: Permission
  Employees: Permission
  Owners: Permission
  Superadmins: {
    delete: boolean
    archive: boolean
  }
}

interface PermissionsTabProps {
  permissions?: SuperadminPermissions
}

export function PermissionsTab({ permissions }: PermissionsTabProps) {
  if (!permissions) {
    return (
      <div className="w-full max-w-4xl mx-auto">
        <Card className="shadow-sm">
          <CardHeader>
            <h2 className="text-2xl font-light">Permissions</h2>
          </CardHeader>
          <CardContent>
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">Aucune permission trouvée</p>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  const PermissionIcon = ({ granted, label }: { granted: boolean; label: string }) => (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <div>
            {granted ? (
              <CheckCircle className="h-5 w-5 text-green-600" />
            ) : (
              <XCircle className="h-5 w-5 text-red-600" />
            )}
          </div>
        </TooltipTrigger>
        <TooltipContent>
          <p>{granted ? `Autorisé: ${label}` : `Non autorisé: ${label}`}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )

  const translatePermission = (key: string) => {
    switch (key) {
      case "delete":
        return "Supprimer"
      case "archive":
        return "Archiver"
      case "promote":
        return "Promouvoir"
      case "demote":
        return "Rétrograder"
      case "verify":
        return "Vérifier"
      default:
        return key
    }
  }

  const permissionSections = [
    { title: "Utilisateurs", permissions: permissions.Users },
    { title: "Entreprises", permissions: permissions.Companies },
    { title: "Documents", permissions: permissions.Documents },
    { title: "Employés", permissions: permissions.Employees },
    { title: "Propriétaires", permissions: permissions.Owners },
    { title: "Super Admins", permissions: permissions.Superadmins },
  ]

  return (
    <div className="w-full max-w-6xl mx-auto">
      <Card className="shadow-sm">
        <CardHeader>
          <h2 className="text-2xl font-light">Permissions</h2>
        </CardHeader>

        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {permissionSections.map((section) => (
              <Card key={section.title} className="shadow-sm hover:shadow-md transition-shadow duration-200">
                <CardHeader className="pb-3">
                  <h3 className="font-medium">{section.title}</h3>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {Object.entries(section.permissions).map(([key, value]) => (
                      <div
                        key={key}
                        className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/50 transition-colors duration-150"
                      >
                        <span className="text-sm font-medium">{translatePermission(key)}</span>
                        <PermissionIcon granted={value} label={`${translatePermission(key)} ${section.title}`} />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
