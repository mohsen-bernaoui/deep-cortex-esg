import type { LeaveRequest } from "@/Types/Company/Company Request/Leave Request";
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
import { CheckCircle, XCircle, Clock, FileText } from "lucide-react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";

interface LeaveRequestTableProps {
  requests: LeaveRequest[];
  isPending: boolean;
  onApprove?: (request: LeaveRequest) => void;
  onReject?: (request: LeaveRequest) => void;
  isProcessing?: boolean;
}

export function LeaveRequestTable({
  requests,
  isPending,
  onApprove,
  onReject,
  isProcessing,
}: LeaveRequestTableProps) {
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

  const getLeaveTypeBadge = (type: string) => {
    switch (type) {
      case "temporary":
        return (
          <Badge
            variant="outline"
            className="bg-blue-50 text-blue-700 border-blue-200"
          >
            Temporaire
          </Badge>
        );
      case "permanent":
        return (
          <Badge
            variant="outline"
            className="bg-purple-50 text-purple-700 border-purple-200"
          >
            Permanent
          </Badge>
        );
      case "other":
        return (
          <Badge
            variant="outline"
            className="bg-gray-50 text-gray-700 border-gray-200"
          >
            Autre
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
          <Clock className="h-12 w-12 text-muted-foreground mb-4" />
        ) : (
          <FileText className="h-12 w-12 text-muted-foreground mb-4" />
        )}
        <h3 className="text-lg font-medium">
          {isPending ? "Aucune demande en attente" : "Aucune demande traitée"}
        </h3>
        <p className="text-sm text-muted-foreground mt-1">
          {isPending
            ? "Toutes les demandes de congé ont été traitées"
            : "Vous n'avez pas encore traité de demandes de congé"}
        </p>
      </div>
    );
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Employé</TableHead>
          <TableHead>Type</TableHead>
          <TableHead>Date de départ</TableHead>
          <TableHead>Durée</TableHead>
          {isPending ? (
            <>
              <TableHead>Raison</TableHead>
              <TableHead>Actions</TableHead>
            </>
          ) : (
            <>
              <TableHead>Statut</TableHead>
              <TableHead>Date de décision</TableHead>
            </>
          )}
        </TableRow>
      </TableHeader>
      <TableBody>
        {requests.map((request) => (
          <TableRow key={request._id}>
            <TableCell className="font-medium">{request.UserId}</TableCell>
            <TableCell>{getLeaveTypeBadge(request.LeaveType)}</TableCell>
            <TableCell>
              {format(new Date(request.LeaveDate), "dd MMM yyyy", {
                locale: fr,
              })}
            </TableCell>
            <TableCell>{request.LeaveDuration} jours</TableCell>

            {isPending ? (
              <>
                <TableCell className="max-w-xs truncate">
                  {request.LeaveReason}
                </TableCell>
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
              </>
            ) : (
              <>
                <TableCell>{getStatusBadge(request.Status)}</TableCell>
                <TableCell>
                  {request.updatedAt &&
                    format(new Date(request.updatedAt), "dd MMM yyyy", {
                      locale: fr,
                    })}
                </TableCell>
              </>
            )}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
