import { useState } from "react";
import { useCompanySelection } from "@/Hooks/Utility/use-Company-Selection";

import type { PromotionRequest } from "@/Types/Company/Company Request/Promotion Request";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { CheckCircle2, XCircle, User, Calendar, Clock } from "lucide-react";
import { formatDate } from "@/lib/utils";
import PromotionRequestSkeleton from "./Skeleton/promotion-request-skeleton";
import {
  useApprovePromotionRequest,
  usePromotionRequests,
  useRejectPromotionRequest,
} from "@/Hooks/Service/Owner/Use-Promotion";

export default function PromotionRequestsPage() {
  const {
    selectedCompanyId,
    userId,
    isLoading: isCompanyLoading,
  } = useCompanySelection();
  const {
    data: requests,
    isLoading: isRequestsLoading,
    refetch,
  } = usePromotionRequests(selectedCompanyId);
  const { mutate: approveRequest, isLoading: isApproving } =
    useApprovePromotionRequest();
  const { mutate: rejectRequest, isLoading: isRejecting } =
    useRejectPromotionRequest();

  const [selectedRequest, setSelectedRequest] =
    useState<PromotionRequest | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isRejectDialogOpen, setIsRejectDialogOpen] = useState(false);

  const handleApprove = (request: PromotionRequest) => {
    approveRequest(
      {
        requestId: request._id,
        companyId: selectedCompanyId as string,
        ownerId: userId,
      },
      {
        onSuccess: () => {
          refetch();
        },
      }
    );
  };

  const handleReject = () => {
    if (!selectedRequest) return;

    rejectRequest(
      {
        requestId: selectedRequest._id,
        companyId: selectedCompanyId as string,
        ownerId: userId,
      },
      {
        onSuccess: () => {
          setIsRejectDialogOpen(false);
          refetch();
        },
      }
    );
  };

  const handleViewDetails = (request: PromotionRequest) => {
    setSelectedRequest(request);
    setIsDetailOpen(true);
  };

  const handleRejectClick = (request: PromotionRequest) => {
    setSelectedRequest(request);
    setIsRejectDialogOpen(true);
  };

  const isLoading = isCompanyLoading || isRequestsLoading;

  if (isCompanyLoading) {
    return <PromotionRequestSkeleton />;
  }

  return (
    <div className="container mx-auto py-8 px-4 md:px-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Demandes de promotion
          </h1>
          <p className="text-muted-foreground mt-1">
            Gérez les demandes de promotion des employés
          </p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Demandes en attente</CardTitle>
          <CardDescription>
            Liste des demandes de promotion nécessitant votre approbation
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isRequestsLoading ? (
            <div className="space-y-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="flex items-center space-x-4">
                  <Skeleton className="h-12 w-12 rounded-full" />
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-[250px]" />
                    <Skeleton className="h-4 w-[200px]" />
                  </div>
                </div>
              ))}
            </div>
          ) : requests &&
            requests.filter((req) => req.Status === "pending").length > 0 ? (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Employé</TableHead>
                    <TableHead className="hidden md:table-cell">
                      Date de demande
                    </TableHead>
                    <TableHead className="hidden md:table-cell">
                      Statut
                    </TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {requests
                    .filter((req) => req.Status === "pending")
                    .map((request) => (
                      <TableRow key={request._id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Avatar>
                              <AvatarFallback>
                                {request.employee?.UserInformation
                                  ?.Firstname?.[0] || "E"}
                                {request.employee?.UserInformation
                                  ?.Lastname?.[0] || ""}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="font-medium">
                                {request.employee?.UserInformation?.Firstname}{" "}
                                {request.employee?.UserInformation?.Lastname}
                              </div>
                              <div className="text-sm text-muted-foreground">
                                {request.employee?.Occupation}
                              </div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="hidden md:table-cell">
                          {formatDate(request.createdAt)}
                        </TableCell>
                        <TableCell className="hidden md:table-cell">
                          <Badge variant="secondary">En attente</Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleViewDetails(request)}
                            >
                              Détails
                            </Button>
                            <Button
                              variant="default"
                              size="sm"
                              onClick={() => handleApprove(request)}
                              disabled={isApproving}
                            >
                              <CheckCircle2 className="h-4 w-4 mr-1" />
                              Approuver
                            </Button>
                            <Button
                              variant="destructive"
                              size="sm"
                              onClick={() => handleRejectClick(request)}
                              disabled={isRejecting}
                            >
                              <XCircle className="h-4 w-4 mr-1" />
                              Refuser
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <CheckCircle2 className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium">Aucune demande en attente</h3>
              <p className="text-muted-foreground mt-1">
                Toutes les demandes de promotion ont été traitées.
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="mt-6">
        <Card>
          <CardHeader>
            <CardTitle>Historique des demandes</CardTitle>
            <CardDescription>
              Demandes de promotion précédemment traitées
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isRequestsLoading ? (
              <div className="space-y-3">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="flex items-center space-x-4">
                    <Skeleton className="h-12 w-12 rounded-full" />
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-[250px]" />
                      <Skeleton className="h-4 w-[200px]" />
                    </div>
                  </div>
                ))}
              </div>
            ) : requests &&
              requests.filter((req) => req.Status !== "pending").length > 0 ? (
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Employé</TableHead>
                      <TableHead className="hidden md:table-cell">
                        Date de demande
                      </TableHead>
                      <TableHead className="hidden md:table-cell">
                        Statut
                      </TableHead>
                      <TableHead className="hidden md:table-cell">
                        Traité par
                      </TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {requests
                      .filter((req) => req.Status !== "pending")
                      .map((request) => (
                        <TableRow key={request._id}>
                          <TableCell>
                            <div className="flex items-center gap-3">
                              <Avatar>
                                <AvatarFallback>
                                  {request.employee?.UserInformation
                                    ?.Firstname?.[0] || "E"}
                                  {request.employee?.UserInformation
                                    ?.Lastname?.[0] || ""}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <div className="font-medium">
                                  {request.employee?.UserInformation?.Firstname}{" "}
                                  {request.employee?.UserInformation?.Lastname}
                                </div>
                                <div className="text-sm text-muted-foreground">
                                  {request.employee?.Occupation}
                                </div>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell className="hidden md:table-cell">
                            {formatDate(request.createdAt)}
                          </TableCell>
                          <TableCell className="hidden md:table-cell">
                            <Badge
                              variant={
                                request.Status === "approved"
                                  ? "success"
                                  : "destructive"
                              }
                            >
                              {request.Status === "approved"
                                ? "Approuvée"
                                : "Refusée"}
                            </Badge>
                          </TableCell>
                          <TableCell className="hidden md:table-cell">
                            {request.Status === "approved"
                              ? request.promotedByUser?.Firstname
                              : request.rejectedByUser?.Firstname}{" "}
                            {request.Status === "approved"
                              ? request.promotedByUser?.Lastname
                              : request.rejectedByUser?.Lastname}
                          </TableCell>
                          <TableCell className="text-right">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleViewDetails(request)}
                            >
                              Détails
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                  </TableBody>
                </Table>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <Clock className="h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium">Aucun historique</h3>
                <p className="text-muted-foreground mt-1">
                  Aucune demande de promotion n'a encore été traitée.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {selectedRequest && (
        <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
          <DialogContent className="sm:max-w-[550px]">
            <DialogHeader>
              <DialogTitle>Détails de la demande de promotion</DialogTitle>
              <DialogDescription>
                Informations sur la demande de promotion
              </DialogDescription>
            </DialogHeader>

            <div className="grid gap-4 py-4">
              <div className="flex items-center gap-4">
                <Avatar className="h-16 w-16">
                  <AvatarFallback className="text-lg">
                    {selectedRequest.employee?.UserInformation
                      ?.Firstname?.[0] || "E"}
                    {selectedRequest.employee?.UserInformation?.Lastname?.[0] ||
                      ""}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="text-lg font-medium">
                    {selectedRequest.employee?.UserInformation?.Firstname}{" "}
                    {selectedRequest.employee?.UserInformation?.Lastname}
                  </h3>
                  <p className="text-muted-foreground">
                    {selectedRequest.employee?.Occupation}
                  </p>
                </div>
              </div>

              <div className="grid gap-2">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">
                    Demande soumise le {formatDate(selectedRequest.createdAt)}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">
                    Employé depuis{" "}
                    {formatDate(
                      selectedRequest.employee?.DateOfEmployment || ""
                    )}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge
                    variant={
                      selectedRequest.Status === "approved"
                        ? "success"
                        : selectedRequest.Status === "rejected"
                        ? "destructive"
                        : "secondary"
                    }
                  >
                    {selectedRequest.Status === "approved"
                      ? "Approuvée"
                      : selectedRequest.Status === "rejected"
                      ? "Refusée"
                      : "En attente"}
                  </Badge>
                </div>
              </div>

              <div className="grid gap-2">
                <h4 className="font-medium">Motivation</h4>
                <div className="rounded-md border p-4 text-sm">
                  {selectedRequest.Motivation}
                </div>
              </div>

              {selectedRequest.Status !== "pending" && (
                <div className="grid gap-2">
                  <h4 className="font-medium">Traité par</h4>
                  <div className="flex items-center gap-2">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback>
                        {selectedRequest.Status === "approved"
                          ? selectedRequest.promotedByUser?.Firstname?.[0] ||
                            "O"
                          : selectedRequest.rejectedByUser?.Firstname?.[0] ||
                            "O"}
                      </AvatarFallback>
                    </Avatar>
                    <span>
                      {selectedRequest.Status === "approved"
                        ? `${selectedRequest.promotedByUser?.Firstname} ${selectedRequest.promotedByUser?.Lastname}`
                        : `${selectedRequest.rejectedByUser?.Firstname} ${selectedRequest.rejectedByUser?.Lastname}`}
                    </span>
                  </div>
                </div>
              )}
            </div>

            <DialogFooter>
              {selectedRequest.Status === "pending" ? (
                <>
                  <Button
                    variant="outline"
                    onClick={() => setIsDetailOpen(false)}
                  >
                    Fermer
                  </Button>
                  <Button
                    variant="destructive"
                    onClick={() => {
                      setIsDetailOpen(false);
                      handleRejectClick(selectedRequest);
                    }}
                    disabled={isRejecting}
                  >
                    <XCircle className="h-4 w-4 mr-1" />
                    Refuser
                  </Button>
                  <Button
                    onClick={() => {
                      setIsDetailOpen(false);
                      handleApprove(selectedRequest);
                    }}
                    disabled={isApproving}
                  >
                    <CheckCircle2 className="h-4 w-4 mr-1" />
                    Approuver
                  </Button>
                </>
              ) : (
                <Button
                  variant="outline"
                  onClick={() => setIsDetailOpen(false)}
                >
                  Fermer
                </Button>
              )}
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      <AlertDialog
        open={isRejectDialogOpen}
        onOpenChange={setIsRejectDialogOpen}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Refuser la demande de promotion</AlertDialogTitle>
            <AlertDialogDescription>
              Êtes-vous sûr de vouloir refuser cette demande de promotion ?
              Cette action ne peut pas être annulée.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Annuler</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleReject}
              className="bg-destructive text-destructive-foreground"
            >
              {isRejecting ? "Refus en cours..." : "Refuser"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
