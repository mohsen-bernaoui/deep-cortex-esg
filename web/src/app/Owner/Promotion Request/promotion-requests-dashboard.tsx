import { useState } from "react";
import { useCompanySelection } from "@/Hooks/Utility/use-Company-Selection";

import { useAppSelector } from "@/Redux/Store";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowUpRight, CheckCircle, XCircle } from "lucide-react";
import type { PromotionRequest } from "@/Types/Company/Company Request/Promotion Request";
import {
  useApprovePromotionRequest,
  usePromotionRequests,
  useRejectPromotionRequest,
} from "@/Hooks/Service/Owner/Use-Promotion";
import { LeaveRequestCard } from "../Leave Request/Card/leave-request-card";
import { PromotionStats } from "./Stats/promotion-stats";
import { PromotionRequestTable } from "./Table/promotion-request-table";
import { PromotionRequestDialog } from "./Dialog/promotion-request-dialog";
import { PromotionRequestsDashboardSkeleton } from "./Skeleton/promotion-request-skeleton";

export default function PromotionRequestsDashboard() {
  const { selectedCompanyId, userId } = useCompanySelection();
  const { isLoading } = usePromotionRequests(selectedCompanyId);
  const { mutate: approveRequest, isLoading: isApproving } =
    useApprovePromotionRequest();
  const { mutate: rejectRequest, isLoading: isRejecting } =
    useRejectPromotionRequest();

  // Get data from Redux store — store key is PromotionRequest, field is promotionRequests
  const { promotionRequests: requests } = useAppSelector(
    (state) => state.PromotionRequest
  );

  const [selectedRequest, setSelectedRequest] =
    useState<PromotionRequest | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [actionType, setActionType] = useState<"approve" | "reject" | null>(
    null
  );

  const pendingRequests = (requests ?? []).filter(
    (req) => req.Status === "pending"
  );
  const approvedRequests = (requests ?? []).filter(
    (req) => req.Status === "approved"
  );
  const rejectedRequests = (requests ?? []).filter(
    (req) => req.Status === "rejected"
  );
  const pendingCount = pendingRequests.length;
  const approvedCount = approvedRequests.length;
  const rejectedCount = rejectedRequests.length;

  const handleAction = (
    request: PromotionRequest,
    action: "approve" | "reject"
  ) => {
    setSelectedRequest(request);
    setActionType(action);
    setDialogOpen(true);
  };

  const confirmAction = () => {
    if (!selectedRequest || !actionType || !selectedCompanyId) return;

    if (actionType === "approve") {
      approveRequest({
        requestId: selectedRequest._id,
        companyId: selectedCompanyId,
        ownerId: userId,
      });
    } else {
      rejectRequest({
        requestId: selectedRequest._id,
        companyId: selectedCompanyId,
        ownerId: userId,
        reason: "",
      });
    }

    setDialogOpen(false);
  };

  if (isLoading) {
    return <PromotionRequestsDashboardSkeleton />;
  }

  return (
    <div className="container mx-auto py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">
          Demandes de promotion
        </h1>
        <p className="text-muted-foreground mt-1">
          Gérez les demandes de promotion des employés
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-4 mb-6">
        <LeaveRequestCard
          title="Total des demandes"
          count={requests.length}
          description="Toutes les demandes de promotion"
        />
        <LeaveRequestCard
          title="En attente"
          count={pendingCount}
          description="Demandes nécessitant une action"
        />
        <LeaveRequestCard
          title="Approuvées"
          count={approvedCount}
          description="Demandes acceptées"
        />
        <LeaveRequestCard
          title="Rejetées"
          count={rejectedCount}
          description="Demandes refusées"
        />
      </div>

      <PromotionStats
        pendingCount={pendingCount}
        approvedCount={approvedCount}
        rejectedCount={rejectedCount}
        totalCount={requests.length}
      />

      <Tabs defaultValue="pending" className="w-full mt-6">
        <TabsList className="mb-4">
          <TabsTrigger value="pending" className="flex items-center">
            <ArrowUpRight className="mr-2 h-4 w-4" />
            En attente ({pendingCount})
          </TabsTrigger>
          <TabsTrigger value="approved" className="flex items-center">
            <CheckCircle className="mr-2 h-4 w-4" />
            Approuvées ({approvedCount})
          </TabsTrigger>
          <TabsTrigger value="rejected" className="flex items-center">
            <XCircle className="mr-2 h-4 w-4" />
            Rejetées ({rejectedCount})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="pending">
          <Card>
            <CardHeader>
              <CardTitle>Demandes en attente</CardTitle>
              <CardDescription>
                Demandes de promotion nécessitant votre approbation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <PromotionRequestTable
                requests={pendingRequests}
                isPending={true}
                onApprove={(request) => handleAction(request, "approve")}
                onReject={(request) => handleAction(request, "reject")}
                isProcessing={isApproving || isRejecting}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="approved">
          <Card>
            <CardHeader>
              <CardTitle>Demandes approuvées</CardTitle>
              <CardDescription>
                Historique des demandes de promotion approuvées
              </CardDescription>
            </CardHeader>
            <CardContent>
              <PromotionRequestTable
                requests={approvedRequests}
                isPending={false}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="rejected">
          <Card>
            <CardHeader>
              <CardTitle>Demandes rejetées</CardTitle>
              <CardDescription>
                Historique des demandes de promotion rejetées
              </CardDescription>
            </CardHeader>
            <CardContent>
              <PromotionRequestTable
                requests={rejectedRequests}
                isPending={false}
              />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <PromotionRequestDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        request={selectedRequest}
        actionType={actionType}
        onConfirm={confirmAction}
        isProcessing={isApproving || isRejecting}
      />
    </div>
  );
}
