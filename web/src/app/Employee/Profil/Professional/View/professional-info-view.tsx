import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Briefcase, Calendar, Link2, Mail, FileText } from "lucide-react";
import { Employee } from "@/Types/Company/Roles/Employee";

interface ProfessionalInfoViewProps {
  employee: Employee | null;
}

export default function ProfessionalInfoView({
  employee,
}: ProfessionalInfoViewProps) {
  if (!employee) return null;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-1">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">
            {employee.Occupation}
          </h2>
          <p className="text-muted-foreground text-sm mt-1">
            Employé depuis le{" "}
            <span className="font-medium">
              {new Date(employee.DateOfEmployment).toLocaleDateString("fr-FR", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
          </p>
        </div>

        <Badge
          variant="secondary"
          className="flex items-center gap-2 px-3 py-1.5"
        >
          <Calendar className="h-4 w-4 text-primary" />
          <span className="font-medium">
            {Math.floor(
              (new Date().getTime() -
                new Date(employee.DateOfEmployment).getTime()) /
                (1000 * 60 * 60 * 24 * 30)
            )}{" "}
            mois d'ancienneté
          </span>
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Contact Card */}
        <Card className="border rounded-lg shadow-sm hover:shadow-md transition-shadow">
          <CardContent className="pt-6 pb-4">
            <div className="flex items-center gap-3 mb-5">
              <div className="p-2 bg-primary/10 rounded-full">
                <Mail className="h-5 w-5 text-primary" />
              </div>
              <h3 className="text-lg font-semibold">Contact professionnel</h3>
            </div>

            <div className="space-y-5 pl-2">
              {employee.CompanyEmail ? (
                <div className="space-y-1">
                  <p className="text-sm font-medium text-muted-foreground">
                    Email professionnel
                  </p>
                  <p className="text-base break-all font-medium">
                    {employee.CompanyEmail}
                  </p>
                </div>
              ) : (
                <p className="text-muted-foreground italic">
                  Aucun email professionnel renseigné
                </p>
              )}

              {employee.LinkedInProfile && (
                <div className="space-y-1">
                  <p className="text-sm font-medium text-muted-foreground">
                    Profil LinkedIn
                  </p>
                  <a
                    href={employee.LinkedInProfile}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline flex items-center gap-2 group"
                  >
                    <Link2 className="h-4 w-4 transition-transform group-hover:scale-110" />
                    <span className="truncate max-w-[200px]">
                      Voir le profil
                    </span>
                  </a>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Status Card */}
        <Card className="border rounded-lg shadow-sm hover:shadow-md transition-shadow">
          <CardContent className="pt-6 pb-4">
            <div className="flex items-center gap-3 mb-5">
              <div className="p-2 bg-primary/10 rounded-full">
                <Briefcase className="h-5 w-5 text-primary" />
              </div>
              <h3 className="text-lg font-semibold">Statut professionnel</h3>
            </div>

            <div className="space-y-4 pl-2">
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">
                  Poste actuel
                </p>
                <p className="text-base font-medium">{employee.Occupation}</p>
              </div>

              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">
                  Statut
                </p>
                <div className="flex items-center gap-2">
                  <div
                    className={`h-2 w-2 rounded-full ${
                      employee.Active ? "bg-green-500" : "bg-red-500"
                    }`}
                  />
                  <p className="text-base font-medium">
                    {employee.Active ? "Actif" : "Inactif"}
                  </p>
                </div>
              </div>

              {employee.PromotionRequest && (
                <div className="space-y-1">
                  <p className="text-sm font-medium text-muted-foreground">
                    Demande de promotion
                  </p>
                  <Badge
                    variant="outline"
                    className="text-amber-600 border-amber-200 bg-amber-50"
                  >
                    En cours de validation
                  </Badge>
                </div>
              )}

              {employee.LeaveRequest && (
                <div className="space-y-1">
                  <p className="text-sm font-medium text-muted-foreground">
                    Demande de congé
                  </p>
                  <Badge
                    variant="outline"
                    className="text-blue-600 border-blue-200 bg-blue-50"
                  >
                    En cours de traitement
                  </Badge>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Description Card */}
      <Card className="border rounded-lg shadow-sm hover:shadow-md transition-shadow">
        <CardContent className="pt-6 pb-4">
          <div className="flex items-center gap-3 mb-5">
            <div className="p-2 bg-primary/10 rounded-full">
              <FileText className="h-5 w-5 text-primary" />
            </div>
            <h3 className="text-lg font-semibold">
              Description professionnelle
            </h3>
          </div>

          {employee.UserDescription ? (
            <div className="prose prose-sm max-w-none pl-2">
              <p className="whitespace-pre-line text-gray-700">
                {employee.UserDescription}
              </p>
            </div>
          ) : (
            <p className="text-muted-foreground italic pl-2">
              Aucune description professionnelle renseignée
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
