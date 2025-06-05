import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PermissionsForm } from "./Form/permissions-form";
import { PermissionsSkeleton } from "./Skeleton/permissions-skeleton";
import { useGetProfile } from "@/Hooks/Service/Super Admin/Use-Profile";
import { UserId } from "@/LocalStorageUtils/Local Storage Utils";

const Permissions = () => {
  const userId = UserId();
  const { data, isLoading, error } = useGetProfile(userId);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Gestion des Permissions
        </h1>
        <p className="text-muted-foreground">
          Configurez vos permissions d'administration
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Permissions Super Admin</CardTitle>
          <CardDescription>
            Gérez vos permissions pour différentes sections du système
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <PermissionsSkeleton />
          ) : error ? (
            <div className="text-center py-8 text-red-500">
              Erreur lors du chargement des permissions
            </div>
          ) : (
            <PermissionsForm data={data} userId={userId} />
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Permissions;
