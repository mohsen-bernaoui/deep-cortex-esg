"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search } from "lucide-react";
import { UsersTable } from "./users-table";
import { UserCreateModal } from "./user-create-modal";
import { UserDetailsModal } from "./user-details-modal";
import {
  useListAllUsers,
  useArchiveUser,
  useRestoreUser,
  useDeleteUser,
  useUpdateUserRole,
} from "@/Hooks/Service/Super Admin/Use-User";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function UsersManagement() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRole, setSelectedRole] = useState<string>("");
  const [selectedActive, setSelectedActive] = useState<string>("");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [page, setPage] = useState(1);

  const {
    data: usersData,
    isLoading,
    refetch,
  } = useListAllUsers({
    role: selectedRole || undefined,
    active: selectedActive ? selectedActive === "true" : undefined,
    page,
    limit: 10,
  });

  const archiveUser = useArchiveUser();
  const restoreUser = useRestoreUser();
  const deleteUser = useDeleteUser();
  const updateUserRole = useUpdateUserRole();

  const handleArchiveUser = async (userId: string, isActive: boolean) => {
    try {
      if (isActive) {
        await archiveUser.mutateAsync(userId);
      } else {
        await restoreUser.mutateAsync(userId);
      }
      refetch();
    } catch (error) {
      console.error("Error archiving/restoring user:", error);
    }
  };

  const handleDeleteUser = async (userId: string) => {
    try {
      await deleteUser.mutateAsync(userId);
      refetch();
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  };

  const handleUpdateRole = async (userId: string, role: string) => {
    try {
      await updateUserRole.mutateAsync({ userId, role });
      refetch();
    } catch (error) {
      console.error("Error updating user role:", error);
    }
  };

  const handleViewDetails = (user: any) => {
    setSelectedUser(user);
    setIsDetailsModalOpen(true);
  };

  return (
    <div className="flex flex-1 flex-col gap-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Gestion des Utilisateurs
          </h1>
          <p className="text-muted-foreground">
            Gérez les comptes utilisateurs et leurs permissions (
            {usersData?.totalUsers || 0} utilisateurs)
          </p>
        </div>
        <Button onClick={() => setIsCreateModalOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Nouvel Utilisateur
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Utilisateurs</CardTitle>
          <CardDescription>
            Liste de tous les utilisateurs enregistrés sur la plateforme
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-2 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Rechercher par email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8"
              />
            </div>
            <Select value={selectedRole} onValueChange={setSelectedRole}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filtrer par rôle" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les rôles</SelectItem>
                <SelectItem value="superadmin">Super Admin</SelectItem>
                <SelectItem value="owner">Propriétaire</SelectItem>
                <SelectItem value="employee">Employé</SelectItem>
                <SelectItem value="pending">En attente</SelectItem>
              </SelectContent>
            </Select>
            <Select value={selectedActive} onValueChange={setSelectedActive}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filtrer par statut" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les statuts</SelectItem>
                <SelectItem value="true">Actifs</SelectItem>
                <SelectItem value="false">Inactifs</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <UsersTable
            data={usersData?.data || []}
            isLoading={isLoading}
            page={page}
            totalPages={usersData?.totalPages || 1}
            onPageChange={setPage}
            onArchive={handleArchiveUser}
            onDelete={handleDeleteUser}
            onUpdateRole={handleUpdateRole}
            onViewDetails={handleViewDetails}
          />
        </CardContent>
      </Card>

      <UserCreateModal
        open={isCreateModalOpen}
        onOpenChange={setIsCreateModalOpen}
        onSuccess={refetch}
      />
      <UserDetailsModal
        open={isDetailsModalOpen}
        onOpenChange={setIsDetailsModalOpen}
        user={selectedUser}
        onUpdate={refetch}
      />
    </div>
  );
}
