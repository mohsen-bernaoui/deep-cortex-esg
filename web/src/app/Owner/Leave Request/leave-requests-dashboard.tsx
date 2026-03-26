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
import { Clock, CheckCircle } from "lucide-react";

import type { LeaveRequest } from "@/Types/Company/Company Request/Leave Request";
import {
  useFetchEmployeeLeaveRequests,
  useHandleEmployeeLeave,
} from "@/Hooks/Service/Owner/Use-Employee-Leave";
import { LeaveRequestCard } from "./Card/leave-request-card";
import { LeaveRequestTable } from "./Table/leave-request-table";
import { LeaveRequestDialog } from "./Dialog/leave-request-dialog";
import { LeaveRequestsDashboardSkeleton } from "./Skeleton/leave-request-skeleton";

export default function LeaveRequestsDashboard() {
  const { selectedCompanyId, userId } = useCompanySelection();
  const { isLoading } = useFetchEmployeeLeaveRequests(selectedCompanyId);
  const { mutate: handleLeaveRequest, isLoading: isProcessing } =
    useHandleEmployeeLeave();

  // Get data from Redux store — slice uses leaveRequests, counts are derived
  const { leaveRequests: requests } = useAppSelector(
    (state) => state.LeaveRequest
  );

  const [selectedRequest, setSelectedRequest] = useState<LeaveRequest | null>(
    null
  );
  const [dialogOpen, setDialogOpen] = useState(false);
  const [actionType, setActionType] = useState<"approve" | "reject" | null>(
    null
  );

  const pendingRequests = (requests ?? []).filter(
    (req) => req.Status === "pending"
  );
  const processedRequests = (requests ?? []).filter(
    (req) => req.Status !== "pending"
  );
  const pendingCount = pendingRequests.length;
  const approvedCount = (requests ?? []).filter(
    (req) => req.Status === "approved"
  ).length;
  const rejectedCount = (requests ?? []).filter(
    (req) => req.Status === "rejected"
  ).length;

  const handleAction = (
    request: LeaveRequest,
    action: "approve" | "reject"
  ) => {
    setSelectedRequest(request);
    setActionType(action);
    setDialogOpen(true);
  };

  const confirmAction = () => {
    if (!selectedRequest || !actionType) return;

    handleLeaveRequest({
      leaveRequestId: selectedRequest._id,
      status: actionType,
      ownerId: userId,
    });

    setDialogOpen(false);
  };

  if (isLoading) {
    return <LeaveRequestsDashboardSkeleton />;
  }

  return (
    <div className="container mx-auto py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Demandes de congé</h1>
        <p className="text-muted-foreground mt-1">
          Gérez les demandes de congé et de départ des employés
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3 mb-6">
        <LeaveRequestCard
          title="Total des demandes"
          count={requests.length}
          description="Toutes les demandes de congé"
        />
        <LeaveRequestCard
          title="En attente"
          count={pendingCount}
          description="Demandes nécessitant une action"
        />
        <LeaveRequestCard
          title="Traitées"
          count={approvedCount + rejectedCount}
          description="Demandes approuvées ou rejetées"
        />
      </div>

      <Tabs defaultValue="pending" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="pending" className="flex items-center">
            <Clock className="mr-2 h-4 w-4" />
            En attente ({pendingCount})
          </TabsTrigger>
          <TabsTrigger value="processed" className="flex items-center">
            <CheckCircle className="mr-2 h-4 w-4" />
            Traitées ({approvedCount + rejectedCount})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="pending">
          <Card>
            <CardHeader>
              <CardTitle>Demandes en attente</CardTitle>
              <CardDescription>
                Demandes de congé nécessitant votre approbation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <LeaveRequestTable
                requests={pendingRequests}
                isPending={true}
                onApprove={(request) => handleAction(request, "approve")}
                onReject={(request) => handleAction(request, "reject")}
                isProcessing={isProcessing}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="processed">
          <Card>
            <CardHeader>
              <CardTitle>Demandes traitées</CardTitle>
              <CardDescription>
                Historique des demandes de congé approuvées ou rejetées
              </CardDescription>
            </CardHeader>
            <CardContent>
              <LeaveRequestTable
                requests={processedRequests}
                isPending={false}
              />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <LeaveRequestDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        request={selectedRequest}
        actionType={actionType}
        onConfirm={confirmAction}
        isProcessing={isProcessing}
      />
    </div>
  );
}
