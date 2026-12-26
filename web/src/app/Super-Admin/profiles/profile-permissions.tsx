"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, XCircle } from "lucide-react";

interface Permission {
  delete: boolean;
  archive: boolean;
  promote?: boolean;
  demote?: boolean;
  verify?: boolean;
}

interface SuperadminPermissions {
  Users: Permission;
  Companies: Permission;
  Documents: Permission;
  Employees: Permission;
  Owners: Permission;
  Superadmins: {
    delete: boolean;
    archive: boolean;
  };
}

interface ProfilePermissionsProps {
  permissions?: SuperadminPermissions;
}

export function ProfilePermissions({ permissions }: ProfilePermissionsProps) {
  if (!permissions) {
    return (
      <div className="text-center py-8">
        <p className="text-muted-foreground">Aucune permission trouvée</p>
      </div>
    );
  }

  const PermissionIcon = ({ granted }: { granted: boolean }) =>
    granted ? (
      <CheckCircle className="h-4 w-4 text-green-600" />
    ) : (
      <XCircle className="h-4 w-4 text-red-600" />
    );

  const permissionSections = [
    {
      title: "Utilisateurs",
      permissions: permissions.Users,
    },
    {
      title: "Entreprises",
      permissions: permissions.Companies,
    },
    {
      title: "Documents",
      permissions: permissions.Documents,
    },
    {
      title: "Employés",
      permissions: permissions.Employees,
    },
    {
      title: "Propriétaires",
      permissions: permissions.Owners,
    },
    {
      title: "Super Admins",
      permissions: permissions.Superadmins,
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {permissionSections.map((section) => (
        <Card key={section.title}>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">{section.title}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {Object.entries(section.permissions).map(([key, value]) => (
              <div key={key} className="flex items-center justify-between">
                <span className="text-sm capitalize">
                  {key === "delete"
                    ? "Supprimer"
                    : key === "archive"
                    ? "Archiver"
                    : key === "promote"
                    ? "Promouvoir"
                    : key === "demote"
                    ? "Rétrograder"
                    : key === "verify"
                    ? "Vérifier"
                    : key}
                </span>
                <PermissionIcon granted={value} />
              </div>
            ))}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
