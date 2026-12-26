import { CheckCircle, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useEffect, useState } from "react";
import { JoinRequest } from "@/Types/Company/Company Request/Join Request";
import {
  useAddEmployee,
  useRejectEmployee,
  useViewJoinRequests,
} from "@/Hooks/Service/Owner/Use-Employee";
import { useAppSelector } from "@/Redux/Store";

interface JoinRequestsCardProps {
  readonly CompanyId: string;
}

interface JoinRequestWithUser extends JoinRequest {
  firstname?: string;
  lastname?: string;
}

function JoinRequestsCard({ CompanyId }: JoinRequestsCardProps) {
  const { data: joinRequestsData } = useViewJoinRequests(CompanyId);
  const OwnerId = useAppSelector((state) => state.Owner.owner?._id);
  const { mutate: acceptUser } = useAddEmployee();
  const { mutate: rejectUser } = useRejectEmployee();
  const [requests, setRequests] = useState<JoinRequestWithUser[]>([]);

  useEffect(() => {
    if (joinRequestsData) {
      const formattedRequests = joinRequestsData.JoinRequest.map(
        (request: JoinRequest) => {
          const userInfo = joinRequestsData.UserInformation.find(
            (user: any) => user.UserId === request.UserId
          );
          return {
            ...request,
            firstname: userInfo?.Firstname,
            lastname: userInfo?.Lastname,
            description: request.UserDescription,
            occupation: request.Occupation,
          };
        }
      );
      setRequests(formattedRequests);
    }
  }, [joinRequestsData]);

  const handleAction = async (
    request: JoinRequestWithUser,
    actionType: "accept" | "reject"
  ) => {
    const data = {
      ownerId: OwnerId,
      userId: request.UserId,
      companyId: CompanyId,
    };

    if (actionType === "accept") {
      acceptUser(data);
      setRequests((prevRequests) =>
        prevRequests.filter((req) => req.UserId !== request.UserId)
      );
    } else if (actionType === "reject") {
      rejectUser(data);
      setRequests((prevRequests) =>
        prevRequests.filter((req) => req.UserId !== request.UserId)
      );
    }
  };

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle>Demandes d'adhésion récentes</CardTitle>
        <CardDescription>
          {requests && requests.length > 0
            ? `${requests.length} demandes en attente de validation`
            : "Aucune demande en attente de validation"}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {requests && Array.isArray(requests) && requests.length > 0 ? (
            requests.map((request) => (
              <div
                key={request._id}
                className="flex flex-col md:flex-row md:items-center justify-between p-4 border rounded-lg"
              >
                <div className="space-y-1">
                  <div className="font-medium">
                    {request.firstname} {request.lastname}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Occupation: {request.occupation}
                  </div>
                  <p className="text-sm">Description: {request.description}</p>
                </div>
                <div className="flex gap-2 mt-4 md:mt-0">
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-destructive hover:bg-red-100 hover:text-red-600"
                    onClick={() => handleAction(request, "reject")}
                  >
                    <XCircle className="mr-2 h-4 w-4 text-red-600" />
                    Refuser
                  </Button>
                  <Button
                    size="sm"
                    className="bg-green-500 hover:bg-green-600"
                    onClick={() => handleAction(request, "accept")}
                  >
                    <CheckCircle className="mr-2 h-4 w-4" />
                    Accepter
                  </Button>
                </div>
              </div>
            ))
          ) : (
            <div>Aucune demande en attente de validation</div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export default JoinRequestsCard;
