"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MoreHorizontal, Eye, Archive, Trash2, UserCog } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { UsersTableSkeleton } from "./users-table-skeleton";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

interface User {
  User: {
    _id: string;
    Email: string;
    Role: string;
    Active: boolean;
    LastLogin?: string;
    createdAt: string;
  };
  UserInformation: {
    Firstname: string;
    Lastname: string;
    PhoneNumber: string;
  } | null;
}

interface UsersTableProps {
  data: User[];
  isLoading: boolean;
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onArchive: (userId: string, isActive: boolean) => void;
  onDelete: (userId: string) => void;
  onUpdateRole: (userId: string, role: string) => void;
  onViewDetails: (user: User) => void;
}

const roleColors = {
  superadmin: "destructive",
  owner: "default",
  employee: "secondary",
  pending: "outline",
};

const roleLabels = {
  superadmin: "Super Admin",
  owner: "Propriétaire",
  employee: "Employé",
  pending: "En attente",
};

export function UsersTable({
  data,
  isLoading,
  page,
  totalPages,
  onPageChange,
  onArchive,
  onDelete,
  onUpdateRole,
  onViewDetails,
}: UsersTableProps) {
  if (isLoading) {
    return <UsersTableSkeleton />;
  }

  return (
    <div className="space-y-4">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Nom</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Rôle</TableHead>
            <TableHead>Statut</TableHead>
            <TableHead>Dernière Connexion</TableHead>
            <TableHead>Date de Création</TableHead>
            <TableHead className="w-[70px]">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((user) => (
            <TableRow key={user.User._id}>
              <TableCell className="font-medium">
                {user.UserInformation
                  ? `${user.UserInformation.Firstname} ${user.UserInformation.Lastname}`
                  : "Non renseigné"}
              </TableCell>
              <TableCell>{user.User.Email}</TableCell>
              <TableCell>
                <Badge
                  variant={
                    roleColors[user.User.Role as keyof typeof roleColors]
                  }
                >
                  {roleLabels[user.User.Role as keyof typeof roleLabels]}
                </Badge>
              </TableCell>
              <TableCell>
                <Badge variant={user.User.Active ? "default" : "secondary"}>
                  {user.User.Active ? "Actif" : "Inactif"}
                </Badge>
              </TableCell>
              <TableCell>
                {user.User.LastLogin
                  ? format(new Date(user.User.LastLogin), "dd/MM/yyyy HH:mm", {
                      locale: fr,
                    })
                  : "Jamais"}
              </TableCell>
              <TableCell>
                {format(new Date(user.User.createdAt), "dd/MM/yyyy", {
                  locale: fr,
                })}
              </TableCell>
              <TableCell>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-8 w-8 p-0">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => onViewDetails(user)}>
                      <Eye className="mr-2 h-4 w-4" />
                      Voir Détails
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() =>
                        onUpdateRole(
                          user.User._id,
                          user.User.Role === "employee" ? "owner" : "employee"
                        )
                      }
                    >
                      <UserCog className="mr-2 h-4 w-4" />
                      Changer Rôle
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={() => onArchive(user.User._id, user.User.Active)}
                    >
                      <Archive className="mr-2 h-4 w-4" />
                      {user.User.Active ? "Archiver" : "Restaurer"}
                    </DropdownMenuItem>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <DropdownMenuItem
                          onSelect={(e) => e.preventDefault()}
                          className="text-destructive"
                        >
                          <Trash2 className="mr-2 h-4 w-4" />
                          Supprimer
                        </DropdownMenuItem>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>
                            Confirmer la suppression
                          </AlertDialogTitle>
                          <AlertDialogDescription>
                            Êtes-vous sûr de vouloir supprimer définitivement
                            cet utilisateur ? Cette action est irréversible.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Annuler</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => onDelete(user.User._id)}
                            className="bg-destructive text-destructive-foreground"
                          >
                            Supprimer
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Page {page} sur {totalPages}
          </p>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange(page - 1)}
              disabled={page <= 1}
            >
              Précédent
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange(page + 1)}
              disabled={page >= totalPages}
            >
              Suivant
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
