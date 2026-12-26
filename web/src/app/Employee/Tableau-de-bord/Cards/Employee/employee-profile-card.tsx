import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Employee } from "@/Types/Company/Roles/Employee";
import { UserInformation } from "@/Types/User/UserInformation";

interface EmployeeProfileCardProps {
  employee: Employee | null;
  userInfo: UserInformation | null;
}

export default function EmployeeProfileCard({
  employee,
  userInfo,
}: EmployeeProfileCardProps) {
  if (!employee || !userInfo) return null;

  return (
    <Card className="border rounded-lg shadow-sm hover:shadow-md transition-shadow">
      <CardHeader className="pb-4">
        <CardTitle className="text-xl font-semibold">Profil Employé</CardTitle>
        <CardDescription className="text-muted-foreground">
          Vos informations professionnelles
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col sm:flex-row items-start gap-6">
          <Avatar className="h-20 w-20 border-2 border-primary/20">
            <AvatarImage src="/placeholder.svg" alt="Avatar" />
            <AvatarFallback className="text-xl font-medium bg-primary/10">
              {userInfo.Firstname?.[0]}
              {userInfo.Lastname?.[0]}
            </AvatarFallback>
          </Avatar>

          <div className="space-y-3 flex-1">
            <div>
              <h3 className="text-xl font-semibold">
                {userInfo.Firstname} {userInfo.Lastname}
              </h3>
              <p className="text-muted-foreground font-medium">
                {employee.Occupation}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3 text-sm">
              <div className="space-y-1">
                <p className="font-medium text-muted-foreground">
                  Email Professionnel
                </p>
                <p
                  className={
                    employee.CompanyEmail
                      ? "font-medium"
                      : "text-muted-foreground italic"
                  }
                >
                  {employee.CompanyEmail ?? "Non spécifié"}
                </p>
              </div>
              <div className="space-y-1">
                <p className="font-medium text-muted-foreground">
                  Date d'embauche
                </p>
                <p className="font-medium">
                  {new Date(employee.DateOfEmployment).toLocaleDateString(
                    "fr-FR",
                    {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    }
                  )}
                </p>
              </div>
              <div className="space-y-1">
                <p className="font-medium text-muted-foreground">LinkedIn</p>
                {employee.LinkedInProfile ? (
                  <a
                    href={employee.LinkedInProfile}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline flex items-center gap-1"
                  >
                    <Link2 className="h-3 w-3" />
                    Voir profil
                  </a>
                ) : (
                  <p className="text-muted-foreground italic">Non spécifié</p>
                )}
              </div>
              <div className="space-y-1">
                <p className="font-medium text-muted-foreground">Téléphone</p>
                <p
                  className={
                    userInfo.PhoneNumber
                      ? "font-medium"
                      : "text-muted-foreground italic"
                  }
                >
                  {userInfo.PhoneNumber || "Non spécifié"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
