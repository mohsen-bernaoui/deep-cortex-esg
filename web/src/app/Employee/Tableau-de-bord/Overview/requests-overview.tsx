import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, XCircle, Clock, FileText } from "lucide-react";

import { Skeleton } from "@/components/ui/skeleton";
import { useViewPromotionStatus } from "@/Hooks/Service/Employee/Use-Promotion";
import { useAppSelector } from "@/Redux/Store";

interface RequestsOverviewProps {
  companyId: string;
  employeeId: string;
}

export default function RequestsOverview({
  companyId,
  employeeId,
}: RequestsOverviewProps) {
  // Vérifier que les IDs sont définis
  const validCompanyId = companyId || "";
  const validEmployeeId = employeeId || "";

  const { isLoading } = useViewPromotionStatus(validCompanyId, validEmployeeId);
  const promotionRequest = useAppSelector(
    (state) => state.PromotionRequest.promotionRequest
  );

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "approved":
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case "rejected":
        return <XCircle className="h-5 w-5 text-red-500" />;
      default:
        return <Clock className="h-5 w-5 text-amber-500" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "approved":
        return (
          <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
            Approuvée
          </Badge>
        );
      case "rejected":
        return (
          <Badge className="bg-red-100 text-red-800 hover:bg-red-100">
            Rejetée
          </Badge>
        );
      default:
        return (
          <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-100">
            En attente
          </Badge>
        );
    }
  };

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-4 w-64" />
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="flex items-start justify-between">
              <div>
                <Skeleton className="h-5 w-40 mb-2" />
                <Skeleton className="h-4 w-32" />
              </div>
              <Skeleton className="h-6 w-24" />
            </div>
            <Skeleton className="h-24 w-full" />
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <div>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Aperçu des Demandes
          </CardTitle>
          <CardDescription>Statut de vos demandes récentes</CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        {promotionRequest ? (
          <div className="space-y-6">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-medium">Demande de Promotion</h3>
                <p className="text-sm text-muted-foreground">
                  Soumise le{" "}
                  {new Date(promotionRequest.createdAt).toLocaleDateString(
                    "fr-FR"
                  )}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {getStatusIcon(promotionRequest.Status)}
                {getStatusBadge(promotionRequest.Status)}
              </div>
            </div>

            <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border">
              <h4 className="text-sm font-medium mb-2 flex items-center gap-2">
                <span className="inline-block w-1 h-4 bg-primary rounded-full"></span>
                Motivation:
              </h4>
              <p className="text-sm text-muted-foreground whitespace-pre-line">
                {promotionRequest.Motivation}
              </p>
            </div>

            <div
              className={`p-4 rounded-lg border flex items-start gap-3 ${
                promotionRequest.Status === "approved"
                  ? "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-900/30"
                  : promotionRequest.Status === "rejected"
                  ? "bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-900/30"
                  : "bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-900/30"
              }`}
            >
              {getStatusIcon(promotionRequest.Status)}
              <div>
                <p className="font-medium">
                  {promotionRequest.Status === "approved"
                    ? "Votre demande a été approuvée!"
                    : promotionRequest.Status === "rejected"
                    ? "Votre demande a été rejetée."
                    : "Votre demande est en cours d'examen."}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {promotionRequest.Status === "pending"
                    ? "Un responsable examinera votre demande dans les plus brefs délais."
                    : "Si vous avez des questions, veuillez contacter votre responsable."}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="py-8 text-center">
            <div className="inline-flex items-center justify-center p-4 bg-gray-100 dark:bg-gray-800 rounded-full mb-4">
              <FileText className="h-6 w-6 text-muted-foreground" />
            </div>
            <p className="text-muted-foreground font-medium">
              Aucune demande active
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Vous n&apos;avez pas de demandes de promotion ou de départ en
              cours
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
