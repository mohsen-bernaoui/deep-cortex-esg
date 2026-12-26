

import type React from "react";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useUpdatePermissions } from "@/Hooks/Service/Super Admin/Use-Profile";

interface PermissionsFormProps {
  data: any;
  userId: string;
}

export function PermissionsForm({ data, userId }: PermissionsFormProps) {
  const updatePermissions = useUpdatePermissions(userId);
  const [permissions, setPermissions] = useState({
    Users: {
      delete: data?.SuperAdmin?.Users?.delete ?? false,
      archive: data?.SuperAdmin?.Users?.archive ?? false,
      promote: data?.SuperAdmin?.Users?.promote ?? false,
      demote: data?.SuperAdmin?.Users?.demote ?? false,
      verify: data?.SuperAdmin?.Users?.verify ?? false,
    },
    Companies: {
      delete: data?.SuperAdmin?.Companies?.delete ?? false,
      archive: data?.SuperAdmin?.Companies?.archive ?? false,
      promote: data?.SuperAdmin?.Companies?.promote ?? false,
      demote: data?.SuperAdmin?.Companies?.demote ?? false,
      verify: data?.SuperAdmin?.Companies?.verify ?? false,
    },
    Documents: {
      delete: data?.SuperAdmin?.Documents?.delete ?? false,
      archive: data?.SuperAdmin?.Documents?.archive ?? false,
      promote: data?.SuperAdmin?.Documents?.promote ?? false,
      demote: data?.SuperAdmin?.Documents?.demote ?? false,
      verify: data?.SuperAdmin?.Documents?.verify ?? false,
    },
    Employees: {
      delete: data?.SuperAdmin?.Employees?.delete ?? false,
      archive: data?.SuperAdmin?.Employees?.archive ?? false,
      promote: data?.SuperAdmin?.Employees?.promote ?? false,
      demote: data?.SuperAdmin?.Employees?.demote ?? false,
      verify: data?.SuperAdmin?.Employees?.verify ?? false,
    },
    Owners: {
      delete: data?.SuperAdmin?.Owners?.delete ?? false,
      archive: data?.SuperAdmin?.Owners?.archive ?? false,
      promote: data?.SuperAdmin?.Owners?.promote ?? false,
      demote: data?.SuperAdmin?.Owners?.demote ?? false,
      verify: data?.SuperAdmin?.Owners?.verify ?? false,
    },
    Superadmins: {
      delete: data?.SuperAdmin?.Superadmins?.delete ?? false,
      archive: data?.SuperAdmin?.Superadmins?.archive ?? false,
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updatePermissions.mutate(permissions);
  };

  const handlePermissionChange = (
    section: string,
    permission: string,
    value: boolean
  ) => {
    setPermissions((prev) => ({
      ...prev,
      [section]: {
        ...prev[section as keyof typeof prev],
        [permission]: value,
      },
    }));
  };

  const sections = [
    {
      key: "Users",
      title: "Utilisateurs",
      description: "Permissions pour la gestion des utilisateurs",
    },
    {
      key: "Companies",
      title: "Entreprises",
      description: "Permissions pour la gestion des entreprises",
    },
    {
      key: "Documents",
      title: "Documents",
      description: "Permissions pour la gestion des documents",
    },
    {
      key: "Employees",
      title: "Employés",
      description: "Permissions pour la gestion des employés",
    },
    {
      key: "Owners",
      title: "Propriétaires",
      description: "Permissions pour la gestion des propriétaires",
    },
    {
      key: "Superadmins",
      title: "Super Admins",
      description: "Permissions pour la gestion des super admins",
    },
  ];

  const getPermissionLabel = (permission: string) => {
    const labels: Record<string, string> = {
      delete: "Supprimer",
      archive: "Archiver",
      promote: "Promouvoir",
      demote: "Rétrograder",
      verify: "Vérifier",
    };
    return labels[permission] || permission;
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {sections.map((section) => (
        <Card key={section.key}>
          <CardHeader>
            <CardTitle>{section.title}</CardTitle>
            <CardDescription>{section.description}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {Object.entries(
                permissions[section.key as keyof typeof permissions]
              ).map(([permission, value]) => (
                <div key={permission} className="flex items-center space-x-2">
                  <Switch
                    id={`${section.key}-${permission}`}
                    checked={value as boolean}
                    onCheckedChange={(checked) =>
                      handlePermissionChange(section.key, permission, checked)
                    }
                  />
                  <Label htmlFor={`${section.key}-${permission}`}>
                    {getPermissionLabel(permission)}
                  </Label>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      ))}

      <Button type="submit" disabled={updatePermissions.isLoading}>
        {updatePermissions.isLoading
          ? "Mise à jour..."
          : "Mettre à jour les permissions"}
      </Button>
    </form>
  );
}
