import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Award, FileText, LogOut } from "lucide-react";
import { useCompanySelection } from "@/Hooks/Utility/use-Company-Selection";
import { useAppSelector } from "@/Redux/Store";
import {
  useCancelPromotionRequest,
  useRequestPromotion,
  useViewPromotionStatus,
} from "@/Hooks/Service/Employee/Use-Promotion";
import { useLeaveCompany } from "@/Hooks/Service/Employee/Use-Leave";
import { useState } from "react";
import PageHeader from "../Header/page-header";
import RequestSkeleton from "./Requests/request-skeleton";
import PromotionRequestForm from "./Form/promotion-request-form";
import LeaveRequestForm from "./Form/leave-request-form";
import RequestStatus from "./Status/request-status";

export default function RequestsPage() {
  const { selectedCompanyId } = useCompanySelection();
  const employee = useAppSelector((state) => state.Employee.employee);
  const promotionRequest = useAppSelector(
    (state) => state.PromotionRequest.promotionRequest
  );

  // Vérifier que les IDs sont définis
  const companyId = selectedCompanyId ?? "";
  const employeeId = employee?._id ?? "";

  // Afficher les IDs pour le débogage
  console.log("CompanyID:", companyId);
  console.log("EmployeeID:", employeeId);

  const { isLoading: isLoadingPromotion } = useViewPromotionStatus(
    companyId,
    employeeId
  );

  const requestPromotion = useRequestPromotion();
  const cancelPromotion = useCancelPromotionRequest();
  const leaveCompany = useLeaveCompany();

  const [activeTab, setActiveTab] = useState("promotion");

  const handlePromotionRequest = (motivation: string) => {
    if (companyId && employeeId) {
      requestPromotion.mutate({
        companyId,
        employeeId,
        motivation,
      });
    } else {
      console.error(
        "Impossible de soumettre la demande: ID d'entreprise ou d'employé manquant"
      );
    }
  };

  const handleCancelPromotion = () => {
    if (companyId && employeeId) {
      cancelPromotion.mutate({
        companyId,
        employeeId,
      });
    } else {
      console.error(
        "Impossible d'annuler la demande: ID d'entreprise ou d'employé manquant"
      );
    }
  };

  const handleLeaveRequest = (data: any) => {
    if (companyId && employeeId) {
      leaveCompany.mutate({
        companyId,
        employeeId,
        data,
      });
    } else {
      console.error(
        "Impossible de soumettre la demande de départ: ID d'entreprise ou d'employé manquant"
      );
    }
  };

  return (
    <div className="container mx-auto py-6 px-4 sm:px-6">
      <PageHeader
        title="Demandes"
        description="Gérez vos demandes de promotion et de départ"
        icon={<FileText className="h-6 w-6" />}
      />

      <Tabs
        value={activeTab}
        onValueChange={setActiveTab}
        className="w-full mt-6"
      >
        <TabsList className="grid w-full grid-cols-2 mb-6">
          <TabsTrigger value="promotion" className="flex items-center gap-2">
            <Award className="h-4 w-4" />
            <span>Demande de Promotion</span>
          </TabsTrigger>
          <TabsTrigger value="depart" className="flex items-center gap-2">
            <LogOut className="h-4 w-4" />
            <span>Demande de Départ</span>
          </TabsTrigger>
        </TabsList>

        <Card>
          <CardHeader>
            <CardTitle>
              {activeTab === "promotion"
                ? "Demande de Promotion"
                : "Demande de Départ"}
            </CardTitle>
            <CardDescription>
              {activeTab === "promotion"
                ? "Soumettez une demande de promotion ou consultez le statut de votre demande actuelle"
                : "Soumettez une demande de départ de l'entreprise"}
            </CardDescription>
          </CardHeader>

          <CardContent>
            <TabsContent value="promotion" className="mt-0">
              {isLoadingPromotion ? (
                <RequestSkeleton />
              ) : promotionRequest ? (
                <RequestStatus
                  status={promotionRequest.Status}
                  date={new Date(promotionRequest.createdAt)}
                  motivation={promotionRequest.Motivation}
                  onCancel={handleCancelPromotion}
                  isCancelling={cancelPromotion.isLoading}
                />
              ) : (
                <PromotionRequestForm
                  onSubmit={handlePromotionRequest}
                  isSubmitting={requestPromotion.isLoading}
                />
              )}
            </TabsContent>

            <TabsContent value="depart" className="mt-0">
              <LeaveRequestForm
                onSubmit={handleLeaveRequest}
                isSubmitting={leaveCompany.isLoading}
              />
            </TabsContent>
          </CardContent>
        </Card>
      </Tabs>
    </div>
  );
}
