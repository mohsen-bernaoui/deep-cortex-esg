import type { PromotionRequest } from "@/Types/Company/Company Request/Promotion Request";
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
import { CheckCircle, XCircle, ArrowUpRight } from "lucide-react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface PromotionRequestTableProps {
  requests: PromotionRequest[];
  isPending: boolean;
  onApprove?: (request: PromotionRequest) => void;
  onReject?: (request: PromotionRequest) => void;
  isProcessing?: boolean;
}

export function PromotionRequestTable({
  requests,
  isPending,
  onApprove,
  onReject,
  isProcessing,
}: PromotionRequestTableProps) {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return (
          <Badge
            variant="outline"
            className="bg-yellow-50 text-yellow-700 border-yellow-200"
          >
            En attente
          </Badge>
        );
      case "approved":
        return (
          <Badge
            variant="outline"
            className="bg-green-50 text-green-700 border-green-200"
          >
            Approuvée
          </Badge>
        );
      case "rejected":
        return (
          <Badge
            variant="outline"
            className="bg-red-50 text-red-700 border-red-200"
          >
            Rejetée
          </Badge>
        );
      default:
        return <Badge variant="outline">Inconnu</Badge>;
    }
  };

  if (requests.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-8 text-center">
        {isPending ? (
          <ArrowUpRight className="h-12 w-12 text-muted-foreground mb-4" />
        ) : (
          <CheckCircle className="h-12 w-12 text-muted-foreground mb-4" />
        )}
        <h3 className="text-lg font-medium">
          {isPending ? "Aucune demande en attente" : "Aucune demande traitée"}
        </h3>
        <p className="text-sm text-muted-foreground mt-1">
          {isPending
            ? "Toutes les demandes de promotion ont été traitées"
            : "Vous n'avez pas encore traité de demandes de promotion"}
        </p>
      </div>
    );
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Employé</TableHead>
          <TableHead>Motivation</TableHead>
          <TableHead>Date de demande</TableHead>
          {isPending ? (
            <TableHead>Actions</TableHead>
          ) : (
            <>
              <TableHead>Statut</TableHead>
              <TableHead>
                {requests[0].Status === "approved"
                  ? "Approuvé par"
                  : "Rejeté par"}
              </TableHead>
            </>
          )}
        </TableRow>
      </TableHeader>
      <TableBody>
        {requests.map((request) => (
          <TableRow key={request._id}>
            <TableCell className="font-medium">
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarImage
                    src={`https://api.dicebear.com/6.x/initials/svg?seed=EM&backgroundColor=00C000&radius=20`}
                    alt="Employé"
                  />
                  <AvatarFallback>EM</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium">{request.EmployeeId}</p>
                </div>
              </div>
            </TableCell>
            <TableCell className="max-w-xs truncate">
              {request.Motivation}
            </TableCell>
            <TableCell>
              {format(new Date(request.createdAt), "dd MMM yyyy", {
                locale: fr,
              })}
            </TableCell>

            {isPending ? (
              <TableCell>
                <div className="flex space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="bg-green-50 text-green-700 border-green-200 hover:bg-green-100 hover:text-green-800"
                    onClick={() => onApprove && onApprove(request)}
                    disabled={isProcessing}
                  >
                    <CheckCircle className="h-4 w-4 mr-1" />
                    Approuver
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="bg-red-50 text-red-700 border-red-200 hover:bg-red-100 hover:text-red-800"
                    onClick={() => onReject && onReject(request)}
                    disabled={isProcessing}
                  >
                    <XCircle className="h-4 w-4 mr-1" />
                    Rejeter
                  </Button>
                </div>
              </TableCell>
            ) : (
              <>
                <TableCell>{getStatusBadge(request.Status)}</TableCell>
                <TableCell>
                  {request.Status === "approved"
                    ? request.PromotedBy || "N/A"
                    : request.RejectedBy || "N/A"}
                </TableCell>
              </>
            )}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
