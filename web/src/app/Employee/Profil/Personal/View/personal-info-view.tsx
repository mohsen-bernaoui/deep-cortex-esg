import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { CalendarDays, MapPin, Phone, Mail, User2 } from "lucide-react";
import { UserInformation } from "@/Types/User/UserInformation";
import { Badge } from "@/components/ui/badge";

interface PersonalInfoViewProps {
  userInfo: UserInformation | null;
}

export default function PersonalInfoView({ userInfo }: PersonalInfoViewProps) {
  if (!userInfo) return null;

  return (
    <div className="space-y-8">
      {/* Profile Header */}
      <div className="flex flex-col sm:flex-row items-start gap-8 p-1">
        <div className="relative">
          <Avatar className="h-28 w-28 border-2 border-primary/20">
            <AvatarImage src="/placeholder.svg" alt="Avatar" />
            <AvatarFallback className="text-2xl font-medium bg-primary/10">
              {userInfo.Firstname?.[0]}
              {userInfo.Lastname?.[0]}
            </AvatarFallback>
          </Avatar>
        </div>

        <div className="space-y-3">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">
              {userInfo.Firstname} {userInfo.Lastname}
            </h2>
          </div>

          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2 text-muted-foreground">
              <div className="p-2 bg-primary/10 rounded-full">
                <User2 className="h-4 w-4 text-primary" />
              </div>
              <span className="font-medium">
                {userInfo.Gender === "Male" ? "Homme" : "Femme"}
              </span>
            </div>

            {userInfo.Dateofbirth && (
              <div className="flex items-center gap-2 text-muted-foreground">
                <div className="p-2 bg-primary/10 rounded-full">
                  <CalendarDays className="h-4 w-4 text-primary" />
                </div>
                <span className="font-medium">
                  Né(e) le{" "}
                  {new Date(userInfo.Dateofbirth).toLocaleDateString("fr-FR", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </span>
              </div>
            )}

            {userInfo.PhoneNumber && (
              <div className="flex items-center gap-2 text-muted-foreground">
                <div className="p-2 bg-primary/10 rounded-full">
                  <Phone className="h-4 w-4 text-primary" />
                </div>
                <span className="font-medium">{userInfo.PhoneNumber}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Address Card */}
        <Card className="border rounded-lg shadow-sm hover:shadow-md transition-shadow">
          <CardContent className="pt-6 pb-4">
            <div className="flex items-center gap-3 mb-5">
              <div className="p-2 bg-primary/10 rounded-full">
                <MapPin className="h-5 w-5 text-primary" />
              </div>
              <h3 className="text-lg font-semibold">Adresse</h3>
            </div>

            {userInfo.Address?.Street ? (
              <div className="space-y-3 pl-2">
                <div className="space-y-1">
                  <p className="text-sm font-medium text-muted-foreground">
                    Adresse
                  </p>
                  <p className="text-base">{userInfo.Address.Street}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-medium text-muted-foreground">
                    Ville
                  </p>
                  <p className="text-base">
                    {userInfo.Address.ZipCode} {userInfo.Address.City}
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-medium text-muted-foreground">
                    Région/Pays
                  </p>
                  <p className="text-base">
                    {userInfo.Address.State && `${userInfo.Address.State}, `}
                    {userInfo.Address.Country}
                  </p>
                </div>
              </div>
            ) : (
              <p className="text-muted-foreground italic pl-2">
                Aucune adresse renseignée
              </p>
            )}
          </CardContent>
        </Card>

        {/* Contact Info Card */}
        <Card className="border rounded-lg shadow-sm hover:shadow-md transition-shadow">
          <CardContent className="pt-6 pb-4">
            <div className="flex items-center gap-3 mb-5">
              <div className="p-2 bg-primary/10 rounded-full">
                <Mail className="h-5 w-5 text-primary" />
              </div>
              <h3 className="text-lg font-semibold">Informations de contact</h3>
            </div>

            <div className="space-y-4 pl-2">
              {userInfo.PhoneNumber && (
                <div className="space-y-1">
                  <p className="text-sm font-medium text-muted-foreground">
                    Téléphone
                  </p>
                  <p className="text-base font-medium">
                    {userInfo.PhoneNumber}
                  </p>
                </div>
              )}

              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">
                  Statut
                </p>
                <div className="flex items-center gap-2">
                  <div
                    className={`h-2 w-2 rounded-full ${
                      userInfo.Active ? "bg-green-500" : "bg-red-500"
                    }`}
                  />
                  <p className="text-base font-medium">
                    {userInfo.Active ? "Actif" : "Inactif"}
                  </p>
                </div>
              </div>

              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">
                  Affilié
                </p>
                <Badge
                  variant={userInfo.IsAffiliated ? "default" : "secondary"}
                >
                  {userInfo.IsAffiliated ? "Oui" : "Non"}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
