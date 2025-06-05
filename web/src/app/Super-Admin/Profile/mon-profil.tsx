

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ProfileForm } from "./Form/profile-form";
import { ProfileSkeleton } from "./Skeleton/profile-skeleton";
import { useGetProfile } from "@/Hooks/Service/Super Admin/Use-Profile";
import { UserId } from "@/LocalStorageUtils/Local Storage Utils";

const MonProfil = () => {
  const userId = UserId();

  const { data, isLoading, error } = useGetProfile(userId);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Mon Profil</h1>
        <p className="text-muted-foreground">
          Gérez vos informations personnelles et paramètres
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Informations Personnelles</CardTitle>
            <CardDescription>
              Mettez à jour vos informations de profil
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <ProfileSkeleton />
            ) : error ? (
              <div className="text-center py-8 text-red-500">
                Erreur lors du chargement du profil
              </div>
            ) : (
              <ProfileForm data={data} userId={userId} />
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Informations du Compte</CardTitle>
            <CardDescription>
              Détails de votre compte et permissions
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <ProfileSkeleton />
            ) : data ? (
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Email</label>
                  <p className="text-sm text-muted-foreground">
                    {data.User?.Email}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium">Rôle</label>
                  <p className="text-sm text-muted-foreground">
                    {data.User?.Role}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium">Statut</label>
                  <p className="text-sm text-muted-foreground">
                    {data.User?.Active ? "Actif" : "Inactif"}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium">
                    Dernière Connexion
                  </label>
                  <p className="text-sm text-muted-foreground">
                    {data.User?.LastLogin
                      ? new Date(data.User.LastLogin).toLocaleDateString(
                          "fr-FR"
                        )
                      : "Jamais"}
                  </p>
                </div>
              </div>
            ) : null}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default MonProfil;
