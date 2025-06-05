"use client";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { useGetUserDetails } from "@/Hooks/Service/Super Admin/Use-User";

interface UserDetailsModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  user: any;
  onUpdate: () => void;
}

export function UserDetailsModal({
  open,
  onOpenChange,
  user,
  onUpdate,
}: UserDetailsModalProps) {
  const { data: userDetails, isLoading } = useGetUserDetails(
    user?.User?._id || "",
    {
      enabled: !!user?.User?._id && open,
    }
  );

  if (!user) return null;

  const roleLabels = {
    superadmin: "Super Admin",
    owner: "Propriétaire",
    employee: "Employé",
    pending: "En attente",
  };

  const roleColors = {
    superadmin: "destructive",
    owner: "default",
    employee: "secondary",
    pending: "outline",
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Détails de l'Utilisateur</DialogTitle>
          <DialogDescription>
            Informations complètes sur l'utilisateur sélectionné
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Informations de base */}
          <div>
            <h3 className="text-lg font-semibold mb-3">
              Informations Personnelles
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-muted-foreground">
                  Nom Complet
                </label>
                <p className="text-sm">
                  {user.UserInformation
                    ? `${user.UserInformation.Firstname} ${user.UserInformation.Lastname}`
                    : "Non renseigné"}
                </p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">
                  Email
                </label>
                <p className="text-sm">{user.User.Email}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">
                  Téléphone
                </label>
                <p className="text-sm">
                  {user.UserInformation?.PhoneNumber || "Non renseigné"}
                </p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">
                  Rôle
                </label>
                <div className="mt-1">
                  <Badge
                    variant={
                      roleColors[user.User.Role as keyof typeof roleColors]
                    }
                  >
                    {roleLabels[user.User.Role as keyof typeof roleLabels]}
                  </Badge>
                </div>
              </div>
            </div>
          </div>

          <Separator />

          {/* Statut et activité */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Statut et Activité</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-muted-foreground">
                  Statut
                </label>
                <div className="mt-1">
                  <Badge variant={user.User.Active ? "default" : "secondary"}>
                    {user.User.Active ? "Actif" : "Inactif"}
                  </Badge>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">
                  Dernière Connexion
                </label>
                <p className="text-sm">
                  {user.User.LastLogin
                    ? format(
                        new Date(user.User.LastLogin),
                        "dd/MM/yyyy à HH:mm",
                        { locale: fr }
                      )
                    : "Jamais connecté"}
                </p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">
                  Date de Création
                </label>
                <p className="text-sm">
                  {format(new Date(user.User.createdAt), "dd/MM/yyyy à HH:mm", {
                    locale: fr,
                  })}
                </p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">
                  Dernière Mise à Jour
                </label>
                <p className="text-sm">
                  {format(
                    new Date(user.User.updatedAt || user.User.createdAt),
                    "dd/MM/yyyy à HH:mm",
                    { locale: fr }
                  )}
                </p>
              </div>
            </div>
          </div>

          {/* Adresse si disponible */}
          {user.UserInformation?.Address && (
            <>
              <Separator />
              <div>
                <h3 className="text-lg font-semibold mb-3">Adresse</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">
                      Pays
                    </label>
                    <p className="text-sm">
                      {user.UserInformation.Address.Country || "Non renseigné"}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">
                      Ville
                    </label>
                    <p className="text-sm">
                      {user.UserInformation.Address.City || "Non renseigné"}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">
                      Code Postal
                    </label>
                    <p className="text-sm">
                      {user.UserInformation.Address.ZipCode || "Non renseigné"}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">
                      Rue
                    </label>
                    <p className="text-sm">
                      {user.UserInformation.Address.Street || "Non renseigné"}
                    </p>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
