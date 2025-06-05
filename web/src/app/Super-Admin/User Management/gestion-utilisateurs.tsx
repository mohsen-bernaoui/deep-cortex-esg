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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, Plus, Filter } from "lucide-react";
import { UsersTable } from "./Table/users-table";
import { useGetAllUsers } from "@/Hooks/Service/Super Admin/Use-Profile";
import { UsersTableSkeleton } from "./Skeleton/users-table-skeleton";

const GestionUtilisateurs = () => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");
  const limit = 10;

  const { data, isLoading, error } = useGetAllUsers({
    page,
    limit,
    role: role,
    search: search,
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Gestion des Utilisateurs
          </h1>
          <p className="text-muted-foreground">
            Gérez tous les utilisateurs de votre système
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Nouvel Utilisateur
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Filtres et Recherche</CardTitle>
          <CardDescription>
            Filtrez et recherchez parmi tous les utilisateurs
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Rechercher par email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-8"
              />
            </div>
            <Select value={role} onValueChange={setRole}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Filtrer par rôle" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les rôles</SelectItem>
                <SelectItem value="pending">En attente</SelectItem>
                <SelectItem value="employee">Employé</SelectItem>
                <SelectItem value="owner">Propriétaire</SelectItem>
                <SelectItem value="superadmin">Super Admin</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Filter className="mr-2 h-4 w-4" />
              Plus de filtres
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Liste des Utilisateurs</CardTitle>
          <CardDescription>
            {data?.totalUsers
              ? `${data.totalUsers} utilisateurs trouvés`
              : "Chargement..."}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <UsersTableSkeleton />
          ) : error ? (
            <div className="text-center py-8 text-red-500">
              Erreur lors du chargement des utilisateurs
            </div>
          ) : (
            <UsersTable data={data} currentPage={page} onPageChange={setPage} />
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default GestionUtilisateurs;
