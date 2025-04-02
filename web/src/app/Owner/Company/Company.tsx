import {
  Building,
  Mail,
  Phone,
  Globe,
  MapPin,
  Calendar,
  Briefcase,
  Users,
  Twitter,
  Facebook,
  Instagram,
  Youtube,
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
import { useSelector } from "react-redux";

export default function CompanyProfilePage() {
  const companyInfo = useSelector(
    (state) => state.CompanyInformation.companyInformation
  );
  const company = useSelector((state) => state.Company.company);

  return (
    <div className="container mx-auto py-8 px-4 md:px-6">
      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-1">
          <Card className="overflow-hidden">
            <div className="h-32 bg-gradient-to-r from-slate-800 to-slate-700"></div>
            <div className="relative px-6">
              <Avatar className="h-24 w-24 absolute -top-12 ring-4 ring-white">
                <AvatarFallback className="bg-slate-200 text-slate-800 text-xl">
                  {companyInfo?.CompanyName?.[0]}
                </AvatarFallback>
              </Avatar>
            </div>
            <CardContent className="mt-16 space-y-4">
              <div>
                <h2 className="text-2xl font-bold">
                  {companyInfo?.CompanyName}
                </h2>
                <p className="text-slate-500">
                  <Badge variant="outline">{companyInfo?.CompanyType}</Badge>
                </p>
              </div>

              <Separator />

              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-slate-500" />
                  <span className="text-sm">{companyInfo?.CompanyEmail}</span>
                </div>
                {companyInfo?.CompanyPhone && (
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-slate-500" />
                    <span className="text-sm">{companyInfo.CompanyPhone}</span>
                  </div>
                )}
                {companyInfo?.CompanyWebsite && (
                  <div className="flex items-center gap-2">
                    <Globe className="h-4 w-4 text-slate-500" />
                    <a
                      href={companyInfo.CompanyWebsite}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-slate-600 hover:text-slate-900"
                    >
                      {companyInfo.CompanyWebsite.replace(/^https?:\/\//, "")}
                    </a>
                  </div>
                )}
                {companyInfo?.CompanyAddress && (
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-slate-500" />
                    <span className="text-sm">
                      {companyInfo.CompanyAddress.CompanyCity},{" "}
                      {companyInfo.CompanyAddress.CompanyCountry}
                    </span>
                  </div>
                )}
              </div>

              <Separator />

              <div className="space-y-3">
                {companyInfo?.CompanyFounded && (
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-slate-500" />
                    <span className="text-sm">
                      Fondée en:{" "}
                      {new Date(companyInfo.CompanyFounded).getFullYear()}
                    </span>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-slate-500" />
                  <span className="text-sm">
                    {company?.Employees?.length || 0} employé(s),{" "}
                    {company?.Owners?.length || 0} propriétaire(s)
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Building className="h-4 w-4 text-slate-500" />
                  <span className="text-sm">
                    Statut:{" "}
                    <Badge
                      variant={company?.Verified ? "success" : "secondary"}
                    >
                      {company?.Verified ? "Vérifié" : "Non vérifié"}
                    </Badge>
                  </span>
                </div>
              </div>

              <Separator />

              <div className="flex flex-wrap gap-2">
                {companyInfo?.CompanyLinkedin && (
                  <Button variant="outline" size="icon" asChild>
                    <a
                      href={companyInfo.CompanyLinkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Linkedin className="h-4 w-4" />
                    </a>
                  </Button>
                )}
                {companyInfo?.CompanyTwitter && (
                  <Button variant="outline" size="icon" asChild>
                    <a
                      href={companyInfo.CompanyTwitter}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Twitter className="h-4 w-4" />
                    </a>
                  </Button>
                )}
                {companyInfo?.CompanyFacebook && (
                  <Button variant="outline" size="icon" asChild>
                    <a
                      href={companyInfo.CompanyFacebook}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Facebook className="h-4 w-4" />
                    </a>
                  </Button>
                )}
                {companyInfo?.CompanyInstagram && (
                  <Button variant="outline" size="icon" asChild>
                    <a
                      href={companyInfo.CompanyInstagram}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Instagram className="h-4 w-4" />
                    </a>
                  </Button>
                )}
                {companyInfo?.CompanyYoutube && (
                  <Button variant="outline" size="icon" asChild>
                    <a
                      href={companyInfo.CompanyYoutube}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Youtube className="h-4 w-4" />
                    </a>
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>À propos de l'entreprise</CardTitle>
              <CardDescription>
                Informations détaillées sur l'entreprise
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {companyInfo?.CompanyDescription ? (
                <div>
                  <h3 className="font-medium mb-2">Description</h3>
                  <p className="text-slate-600">
                    {companyInfo.CompanyDescription}
                  </p>
                </div>
              ) : (
                <p className="text-slate-500 italic">
                  Aucune description disponible
                </p>
              )}

              <Separator />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h3 className="font-medium mb-2">Secteurs d'activité</h3>
                  {companyInfo?.CompanySectorOfActivity &&
                  companyInfo.CompanySectorOfActivity.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {companyInfo.CompanySectorOfActivity.map(
                        (sector, index) => (
                          <Badge key={index} variant="secondary">
                            {sector}
                          </Badge>
                        )
                      )}
                    </div>
                  ) : (
                    <p className="text-slate-500 italic">
                      Aucun secteur spécifié
                    </p>
                  )}

                  {companyInfo?.CompanySpecialities &&
                    companyInfo.CompanySpecialities.length > 0 && (
                      <>
                        <h3 className="font-medium mb-2 mt-4">Spécialités</h3>
                        <div className="flex flex-wrap gap-2">
                          {companyInfo.CompanySpecialities.map(
                            (speciality, index) => (
                              <Badge key={index} variant="outline">
                                {speciality}
                              </Badge>
                            )
                          )}
                        </div>
                      </>
                    )}
                </div>

                <div>
                  <h3 className="font-medium mb-2">Fondateurs</h3>
                  {companyInfo?.CompanyFounderName &&
                  companyInfo.CompanyFounderName.length > 0 ? (
                    <ul className="space-y-2">
                      {companyInfo.CompanyFounderName.map((founder, index) => (
                        <li key={index} className="flex items-center gap-2">
                          <User className="h-4 w-4 text-slate-500" />
                          <span>{founder}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-slate-500 italic">
                      Aucun fondateur spécifié
                    </p>
                  )}
                </div>
              </div>

              <Separator />

              <div>
                <h3 className="font-medium mb-2">Adresse complète</h3>
                {companyInfo?.CompanyAddress ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <ul className="space-y-2">
                      <li className="flex justify-between">
                        <span className="text-slate-500">Rue</span>
                        <span>{companyInfo.CompanyAddress.CompanyStreet}</span>
                      </li>
                      <li className="flex justify-between">
                        <span className="text-slate-500">Ville</span>
                        <span>{companyInfo.CompanyAddress.CompanyCity}</span>
                      </li>
                      <li className="flex justify-between">
                        <span className="text-slate-500">Code postal</span>
                        <span>{companyInfo.CompanyAddress.CompanyZipCode}</span>
                      </li>
                      <li className="flex justify-between">
                        <span className="text-slate-500">Région</span>
                        <span>{companyInfo.CompanyAddress.CompanyState}</span>
                      </li>
                      <li className="flex justify-between">
                        <span className="text-slate-500">Pays</span>
                        <span>{companyInfo.CompanyAddress.CompanyCountry}</span>
                      </li>
                    </ul>
                  </div>
                ) : (
                  <p className="text-slate-500 italic">
                    Aucune adresse disponible
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Membres de l'entreprise</CardTitle>
              <CardDescription>Propriétaires et employés</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h3 className="font-medium mb-2">Propriétaires</h3>
                  {company?.Owners && company.Owners.length > 0 ? (
                    <div className="space-y-2">
                      {company.Owners.map((ownerId) => (
                        <Button
                          key={ownerId}
                          variant="outline"
                          className="w-full justify-start"
                          asChild
                        >
                          <a href={`/owner/profil`}>
                            <Briefcase className="mr-2 h-4 w-4" />
                            Voir le profil du propriétaire
                          </a>
                        </Button>
                      ))}
                    </div>
                  ) : (
                    <p className="text-slate-500 italic">Aucun propriétaire</p>
                  )}
                </div>

                <Separator />

                <div>
                  <h3 className="font-medium mb-2">Employés</h3>
                  {company?.Employees && company.Employees.length > 0 ? (
                    <div className="space-y-2">
                      {company.Employees.map((employeeId) => (
                        <Button
                          key={employeeId}
                          variant="outline"
                          className="w-full justify-start"
                          asChild
                        >
                          <a href={`/owner/employés`}>
                            <Users className="mr-2 h-4 w-4" />
                            Voir le profil de l'employé
                          </a>
                        </Button>
                      ))}
                    </div>
                  ) : (
                    <p className="text-slate-500 italic">Aucun employé</p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
