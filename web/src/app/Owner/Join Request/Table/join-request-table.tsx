import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, XCircle, User } from "lucide-react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { UserInformation } from "@/Types/User/UserInformation";
import { JoinRequest } from "@/Types/Company/Company Request/Join Request";

interface JoinRequestTableProps {
  requests: JoinRequest[];
  userInfo: UserInformation[];
  onApprove: (request: any) => void;
  onReject: (request: any) => void;
  isProcessing: boolean;
}

export function JoinRequestTable({
  requests,
  userInfo,
  onApprove,
  onReject,
  isProcessing,
}: JoinRequestTableProps) {
  const getUserInfo = (userId: string) => {
    return userInfo.find((info: any) => info.UserId === userId);
  };

  const getInitials = (userInfo: UserInformation) => {
    if (!userInfo) return "??";
    return `${userInfo.Firstname?.[0] || ""}${userInfo.Lastname?.[0] || ""}`;
  };

  if (requests.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-8 text-center">
        <User className="h-12 w-12 text-muted-foreground mb-4" />
        <h3 className="text-lg font-medium">Aucune demande en attente</h3>
        <p className="text-sm text-muted-foreground mt-1">
          Vous n'avez pas de nouvelles demandes d'adhésion à traiter
        </p>
      </div>
    );
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Utilisateur</TableHead>
          <TableHead>Email professionnel</TableHead>
          <TableHead>Poste</TableHead>
          <TableHead>Date de demande</TableHead>
          <TableHead>Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {requests.map((request: JoinRequest) => {
          const userInfoData = getUserInfo(request.UserId);
          return (
            <TableRow key={request._id}>
              <TableCell>
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarImage
                      src={`https://api.dicebear.com/6.x/initials/svg?seed=${getInitials(
                        userInfoData
                      )}&backgroundColor=00C000&radius=20`}
                      alt={userInfoData?.Firstname ?? "Utilisateur"}
                    />
                    <AvatarFallback>{getInitials(userInfoData)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">
                      {userInfoData
                        ? `${userInfoData.Firstname} ${userInfoData.Lastname}`
                        : "Utilisateur inconnu"}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {userInfoData?.PhoneNumber ?? "Pas de téléphone"}
                    </p>
                  </div>
                </div>
              </TableCell>
              <TableCell>{request.CompanyEmail ?? "Non spécifié"}</TableCell>
              <TableCell>
                <Badge
                  variant="outline"
                  className="bg-blue-50 text-blue-700 border-blue-200"
                >
                  {request.Occupation || "Non spécifié"}
                </Badge>
              </TableCell>
              <TableCell>
                {request.createdAt &&
                  format(new Date(request.createdAt), "dd MMM yyyy", {
                    locale: fr,
                  })}
              </TableCell>
              <TableCell>
                <div className="flex space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="bg-green-50 text-green-700 border-green-200 hover:bg-green-100 hover:text-green-800"
                    onClick={() => onApprove(request)}
                    disabled={isProcessing}
                  >
                    <CheckCircle className="h-4 w-4 mr-1" />
                    Approuver
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="bg-red-50 text-red-700 border-red-200 hover:bg-red-100 hover:text-red-800"
                    onClick={() => onReject(request)}
                    disabled={isProcessing}
                  >
                    <XCircle className="h-4 w-4 mr-1" />
                    Rejeter
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}
