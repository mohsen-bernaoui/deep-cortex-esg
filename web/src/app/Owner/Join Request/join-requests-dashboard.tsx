import { useState } from "react";

import { useAppSelector } from "@/Redux/Store";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useCompanySelection } from "@/Hooks/Utility/use-Company-Selection";
import {
  useAddEmployee,
  useRejectEmployee,
  useViewJoinRequests,
} from "@/Hooks/Service/Owner/Use-Employee";
import { JoinRequestTable } from "./Table/join-request-table";
import { JoinRequestDialog } from "./Dialog/join-request-dialog";
import { JoinRequestsDashboardSkeleton } from "./Skeleton/join-request-skeleton";
import { UserInformation } from "@/Types/User/UserInformation";

export default function JoinRequestsDashboard() {
  const { selectedCompanyId, userId } = useCompanySelection();
  const { isLoading } = useViewJoinRequests(selectedCompanyId as string);
  const { mutate: addEmployee, isLoading: isAdding } = useAddEmployee();
  const { mutate: rejectEmployee, isLoading: isRejecting } =
    useRejectEmployee();

  // Get data from Redux store — slice uses joinRequests, no userInfo field
  const { joinRequests: requests } = useAppSelector((state) => state.JoinRequest);
  const userInfo: UserInformation[] = [];

  const [selectedRequest, setSelectedRequest] = useState<any | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [actionType, setActionType] = useState<"approve" | "reject" | null>(
    null
  );

  const handleAction = (request: any, action: "approve" | "reject") => {
    setSelectedRequest(request);
    setActionType(action);
    setDialogOpen(true);
  };

  const confirmAction = () => {
    if (!selectedRequest || !actionType || !selectedCompanyId) return;

    if (actionType === "approve") {
      addEmployee({
        ownerId: userId,
        userId: selectedRequest.UserId,
        companyId: selectedCompanyId,
      });
    } else {
      rejectEmployee({
        ownerId: userId,
        userId: selectedRequest.UserId,
        companyId: selectedCompanyId,
      });
    }

    setDialogOpen(false);
  };

  const getUserInfo = (userId: string) => {
    return userInfo.find(
      (info: Partial<UserInformation>) => info.UserId === userId
    );
  };

  if (isLoading) {
    return <JoinRequestsDashboardSkeleton />;
  }

  return (
    <div className="container mx-auto py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">
          Demandes d'adhésion
        </h1>
        <p className="text-muted-foreground mt-1">
          Gérez les demandes d'adhésion à votre entreprise
        </p>
      </div>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Demandes en attente</CardTitle>
          <CardDescription>
            Demandes d'adhésion nécessitant votre approbation
          </CardDescription>
        </CardHeader>
        <CardContent>
          <JoinRequestTable
            requests={requests}
            userInfo={userInfo}
            onApprove={(request) => handleAction(request, "approve")}
            onReject={(request) => handleAction(request, "reject")}
            isProcessing={isAdding || isRejecting}
          />
        </CardContent>
      </Card>

      <JoinRequestDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        request={selectedRequest}
        userInfo={selectedRequest ? getUserInfo(selectedRequest.UserId) : null}
        actionType={actionType}
        onConfirm={confirmAction}
        isProcessing={isAdding || isRejecting}
      />
    </div>
  );
}
