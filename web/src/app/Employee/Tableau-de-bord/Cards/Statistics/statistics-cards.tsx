import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { ArrowUp, Clock, Calendar, Building2 } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { useViewPromotionStatus } from "@/Hooks/Service/Employee/Use-Promotion";
import { useAppSelector } from "@/Redux/Store";

interface StatisticsCardsProps {
  companyId: string;
  employeeId: string;
}

export default function StatisticsCards({
  companyId,
  employeeId,
}: StatisticsCardsProps) {
  // Vérifier que les IDs sont définis
  const validCompanyId = companyId || "";
  const validEmployeeId = employeeId || "";

  const { isLoading } = useViewPromotionStatus(validCompanyId, validEmployeeId);
  const employee = useAppSelector((state) => state.Employee.employee);
  const promotionRequest = useAppSelector(
    (state) => state.PromotionRequest.promotionRequest
  );

  // Calculate employment duration
  const employmentDate = employee?.DateOfEmployment
    ? new Date(employee.DateOfEmployment)
    : new Date();
  const today = new Date();
  const employmentMonths = Math.floor(
    (today.getTime() - employmentDate.getTime()) / (1000 * 60 * 60 * 24 * 30)
  );

  const stats = [
    {
      title: "Statut de Promotion",
      value: promotionRequest ? promotionRequest.Status : "Aucune demande",
      icon: ArrowUp,
      description: promotionRequest
        ? `Demande soumise le ${new Date(
            promotionRequest.createdAt
          ).toLocaleDateString("fr-FR")}`
        : "Aucune demande de promotion en cours",
      color:
        promotionRequest?.Status === "approved"
          ? "text-green-500"
          : promotionRequest?.Status === "rejected"
          ? "text-red-500"
          : promotionRequest?.Status === "pending"
          ? "text-amber-500"
          : "text-blue-500",
    },
    {
      title: "Ancienneté",
      value: `${employmentMonths} mois`,
      icon: Clock,
      description: `Employé depuis ${employmentDate.toLocaleDateString(
        "fr-FR"
      )}`,
      color: "text-purple-500",
    },
    {
      title: "Poste Actuel",
      value: employee?.Occupation ?? "Non spécifié",
      icon: Building2,
      description: "Votre poste actuel dans l'entreprise",
      color: "text-indigo-500",
    },
    {
      title: "Dernière Activité",
      value: "Aujourd'hui",
      icon: Calendar,
      description: `Dernière connexion: ${today.toLocaleDateString("fr-FR")}`,
      color: "text-cyan-500",
    },
  ];

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((_, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <Skeleton className="h-5 w-32" />
              <Skeleton className="h-4 w-4 rounded-full" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-8 w-24 mb-1" />
              <Skeleton className="h-4 w-full" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <Card key={index} className="overflow-hidden">
          <div
            className={`h-1 bg-gradient-to-r ${
              index === 0
                ? promotionRequest?.Status === "approved"
                  ? "from-green-400 to-green-600"
                  : promotionRequest?.Status === "rejected"
                  ? "from-red-400 to-red-600"
                  : promotionRequest?.Status === "pending"
                  ? "from-amber-400 to-amber-600"
                  : "from-blue-400 to-blue-600"
                : index === 1
                ? "from-purple-400 to-purple-600"
                : index === 2
                ? "from-indigo-400 to-indigo-600"
                : "from-cyan-400 to-cyan-600"
            }`}
          ></div>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            <stat.icon className={`h-4 w-4 ${stat.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {index === 0 &&
                promotionRequest?.Status === "pending" &&
                "En attente"}
              {index === 0 &&
                promotionRequest?.Status === "approved" &&
                "Approuvée"}
              {index === 0 &&
                promotionRequest?.Status === "rejected" &&
                "Rejetée"}
              {index === 0 && !promotionRequest && "Aucune demande"}
              {index !== 0 && stat.value}
            </div>
            <p className="text-xs text-muted-foreground">{stat.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
