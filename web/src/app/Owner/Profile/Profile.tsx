import {
  Mail,
  Phone,
  MapPin,
  Calendar,
  Briefcase,
  Linkedin,
  User,
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/utils";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

export default function OwnerProfilePage() {
  const user = useSelector((state) => state.User.user);
  const userInfo = useSelector(
    (state) => state.UserInformation.userInformation
  );
  const owner = useSelector((state) => state.Owner.owner);

  return (
    <div className=" mx-auto py-8 px-4 md:px-6">
      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-1">
          <Card className="overflow-hidden">
            <div className="h-32 bg-gradient-to-r from-slate-800 to-slate-700"></div>
            <div className="relative px-6">
              <Avatar className="h-24 w-24 absolute -top-12 ring-4 ring-white">
                <AvatarFallback className="bg-slate-200 text-slate-800 text-xl">
                  {userInfo?.Firstname?.[0]}
                  {userInfo?.Lastname?.[0]}
                </AvatarFallback>
              </Avatar>
            </div>
            <CardContent className="mt-16 space-y-4">
              <div>
                <h2 className="text-2xl font-bold">
                  {userInfo?.Firstname} {userInfo?.Lastname}
                </h2>
                <p className="text-slate-500">{owner?.Occupation}</p>
              </div>

              <Separator />

              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-slate-500" />
                  <span className="text-sm">{user?.Email}</span>
                </div>
                {userInfo?.PhoneNumber && (
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-slate-500" />
                    <span className="text-sm">{userInfo.PhoneNumber}</span>
                  </div>
                )}
                {owner?.CompanyEmail && (
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-slate-500" />
                    <span className="text-sm">
                      {owner.CompanyEmail} (Professionnel)
                    </span>
                  </div>
                )}
                {userInfo?.Address && (
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-slate-500" />
                    <span className="text-sm">
                      {userInfo.Address.City}, {userInfo.Address.Country}
                    </span>
                  </div>
                )}
              </div>

              <Separator />

              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-slate-500" />
                  <span className="text-sm">
                    Rôle: <Badge variant="outline">{user?.Role}</Badge>
                  </span>
                </div>
                {owner?.DateOfEmployment && (
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-slate-500" />
                    <span className="text-sm">
                      Employé depuis: {formatDate(owner.DateOfEmployment)}
                    </span>
                  </div>
                )}
                {owner?.OwnerShip && (
                  <div className="flex items-center gap-2">
                    <Briefcase className="h-4 w-4 text-slate-500" />
                    <span className="text-sm">Propriétaire</span>
                  </div>
                )}
              </div>

              {owner?.LinkedInProfile && (
                <>
                  <Separator />
                  <div>
                    <Button variant="outline" className="w-full" asChild>
                      <a
                        href={owner.LinkedInProfile}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Linkedin className="mr-2 h-4 w-4" />
                        Profil LinkedIn
                      </a>
                    </Button>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>À propos</CardTitle>
              <CardDescription>
                Informations personnelles et professionnelles
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {owner?.UserDescription ? (
                <div>
                  <h3 className="font-medium mb-2">Description</h3>
                  <p className="text-slate-600">{owner.UserDescription}</p>
                </div>
              ) : (
                <p className="text-slate-500 italic">
                  Aucune description disponible
                </p>
              )}

              <Separator />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h3 className="font-medium mb-2">
                    Informations personnelles
                  </h3>
                  <ul className="space-y-2">
                    <li className="flex justify-between">
                      <span className="text-slate-500">Genre</span>
                      <span>{userInfo?.Gender || "Non spécifié"}</span>
                    </li>
                    <li className="flex justify-between">
                      <span className="text-slate-500">Date de naissance</span>
                      <span>
                        {userInfo?.Dateofbirth
                          ? formatDate(userInfo.Dateofbirth)
                          : "Non spécifiée"}
                      </span>
                    </li>
                    <li className="flex justify-between">
                      <span className="text-slate-500">Dernière connexion</span>
                      <span>
                        {user?.LastLogin
                          ? formatDate(user.LastLogin)
                          : "Jamais"}
                      </span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-medium mb-2">Adresse</h3>
                  {userInfo?.Address ? (
                    <ul className="space-y-2">
                      <li className="flex justify-between">
                        <span className="text-slate-500">Rue</span>
                        <span>{userInfo.Address.Street}</span>
                      </li>
                      <li className="flex justify-between">
                        <span className="text-slate-500">Ville</span>
                        <span>{userInfo.Address.City}</span>
                      </li>
                      <li className="flex justify-between">
                        <span className="text-slate-500">Code postal</span>
                        <span>{userInfo.Address.ZipCode}</span>
                      </li>
                      <li className="flex justify-between">
                        <span className="text-slate-500">Région</span>
                        <span>{userInfo.Address.State}</span>
                      </li>
                      <li className="flex justify-between">
                        <span className="text-slate-500">Pays</span>
                        <span>{userInfo.Address.Country}</span>
                      </li>
                    </ul>
                  ) : (
                    <p className="text-slate-500 italic">
                      Aucune adresse disponible
                    </p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Entreprises</CardTitle>
              <CardDescription>
                Entreprises associées à ce profil
              </CardDescription>
            </CardHeader>
            <CardContent>
              {user?.Company && user.Company.length > 0 ? (
                <div className="space-y-4">
                  {user.Company.map((companyId) => (
                    <Button
                      key={companyId}
                      variant="outline"
                      className="w-full justify-start"
                      asChild
                    >
                      <Link to={`/owner/entreprise`}>
                        <Briefcase className="mr-2 h-4 w-4" />
                        Voir l'entreprise
                      </Link>
                    </Button>
                  ))}
                </div>
              ) : (
                <p className="text-slate-500 italic">
                  Aucune entreprise associée
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
