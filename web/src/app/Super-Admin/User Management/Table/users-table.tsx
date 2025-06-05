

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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MoreHorizontal, Edit, Archive, Trash2 } from "lucide-react";
import {
  useDeleteAdmin,
  useArchiveAdmin,
} from "@/Hooks/Service/Super Admin/Use-Profile";

interface UsersTableProps {
  data: any;
  currentPage: number;
  onPageChange: (page: number) => void;
}

export function UsersTable({
  data,
  currentPage,
  onPageChange,
}: UsersTableProps) {
  const deleteAdmin = useDeleteAdmin();
  const archiveAdmin = useArchiveAdmin();

  const getRoleBadge = (role: string) => {
    const variants: Record<
      string,
      "default" | "secondary" | "destructive" | "outline"
    > = {
      superadmin: "default",
      owner: "secondary",
      employee: "outline",
      pending: "destructive",
    };

    const labels: Record<string, string> = {
      superadmin: "Super Admin",
      owner: "Propriétaire",
      employee: "Employé",
      pending: "En attente",
    };

    return (
      <Badge variant={variants[role] || "outline"}>
        {labels[role] || role}
      </Badge>
    );
  };

  const handleDelete = (id: string) => {
    if (confirm("Êtes-vous sûr de vouloir supprimer cet administrateur ?")) {
      deleteAdmin.mutate(id);
    }
  };

  const handleArchive = (id: string, currentStatus: boolean) => {
    archiveAdmin.mutate({ id, archive: currentStatus });
  };

  if (!data?.data) return null;

  return (
    <div className="space-y-4">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Utilisateur</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Rôle</TableHead>
            <TableHead>Statut</TableHead>
            <TableHead>Dernière Connexion</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.data.map((item: any) => (
            <TableRow key={item.User._id}>
              <TableCell className="flex items-center space-x-3">
                <Avatar className="h-8 w-8">
                  <AvatarImage src="/placeholder.svg" />
                  <AvatarFallback>
                    {item.UserInformation?.Firstname?.[0]}
                    {item.UserInformation?.Lastname?.[0]}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-medium">
                    {item.UserInformation?.Firstname}{" "}
                    {item.UserInformation?.Lastname}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    ID: {item.User._id.slice(-8)}
                  </div>
                </div>
              </TableCell>
              <TableCell>{item.User.Email}</TableCell>
              <TableCell>{getRoleBadge(item.User.Role)}</TableCell>
              <TableCell>
                <Badge variant={item.User.Active ? "default" : "secondary"}>
                  {item.User.Active ? "Actif" : "Inactif"}
                </Badge>
              </TableCell>
              <TableCell>
                {item.User.LastLogin
                  ? new Date(item.User.LastLogin).toLocaleDateString("fr-FR")
                  : "Jamais"}
              </TableCell>
              <TableCell className="text-right">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-8 w-8 p-0">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                    <DropdownMenuItem>
                      <Edit className="mr-2 h-4 w-4" />
                      Modifier
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={() =>
                        handleArchive(item.User._id, !item.User.Active)
                      }
                    >
                      <Archive className="mr-2 h-4 w-4" />
                      {item.User.Active ? "Archiver" : "Désarchiver"}
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      className="text-red-600"
                      onClick={() => handleDelete(item.User._id)}
                    >
                      <Trash2 className="mr-2 h-4 w-4" />
                      Supprimer
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {data.totalPages > 1 && (
        <div className="flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            Page {currentPage} sur {data.totalPages}
          </div>
          <div className="flex space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange(currentPage - 1)}
              disabled={currentPage <= 1}
            >
              Précédent
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange(currentPage + 1)}
              disabled={currentPage >= data.totalPages}
            >
              Suivant
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
