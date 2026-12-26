"use client";

import { useState } from "react";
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
import {
  MoreHorizontal,
  Eye,
  CheckCircle,
  XCircle,
  Archive,
  Trash2,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { CompaniesTableSkeleton } from "./companies-table-skeleton";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface Company {
  _id: string;
  Verified: boolean;
  Active: boolean;
  createdAt: string;
  CompanyInformation: {
    CompanyName: string;
    CompanyEmail: string;
    CompanyType: string;
    CompanySectorOfActivity: string[];
  };
}

interface CompaniesTableProps {
  data: Company[];
  isLoading: boolean;
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onVerify: (companyId: string) => void;
  onReject: (companyId: string, reason: string) => void;
  onArchive: (companyId: string, isActive: boolean) => void;
  onDelete: (companyId: string) => void;
  onViewDetails: (company: Company) => void;
}

export function CompaniesTable({
  data,
  isLoading,
  page,
  totalPages,
  onPageChange,
  onVerify,
  onReject,
  onArchive,
  onDelete,
  onViewDetails,
}: CompaniesTableProps) {
  const [rejectReason, setRejectReason] = useState("");
  const [selectedCompanyId, setSelectedCompanyId] = useState<string | null>(
    null
  );

  if (isLoading) {
    return <CompaniesTableSkeleton />;
  }

  const handleReject = () => {
    if (selectedCompanyId && rejectReason.trim()) {
      onReject(selectedCompanyId, rejectReason);
      setRejectReason("");
      setSelectedCompanyId(null);
    }
  };

  return (
    <div className="space-y-4">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Nom de l'Entreprise</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Secteur</TableHead>
            <TableHead>Statut</TableHead>
            <TableHead>Vérifiée</TableHead>
            <TableHead>Date de Création</TableHead>
            <TableHead className="w-[70px]">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((company) => (
            <TableRow key={company._id}>
              <TableCell className="font-medium">
                {company.CompanyInformation?.CompanyName || "Non renseigné"}
              </TableCell>
              <TableCell>
                {company.CompanyInformation?.CompanyEmail || "Non renseigné"}
              </TableCell>
              <TableCell>
                <Badge variant="outline">
                  {company.CompanyInformation?.CompanyType || "Non défini"}
                </Badge>
              </TableCell>
              <TableCell>
                {company.CompanyInformation?.CompanySectorOfActivity?.[0] ||
                  "Non défini"}
              </TableCell>
              <TableCell>
                <Badge variant={company.Active ? "default" : "secondary"}>
                  {company.Active ? "Active" : "Inactive"}
                </Badge>
              </TableCell>
              <TableCell>
                <Badge variant={company.Verified ? "default" : "destructive"}>
                  {company.Verified ? "Vérifiée" : "Non vérifiée"}
                </Badge>
              </TableCell>
              <TableCell>
                {format(new Date(company.createdAt), "dd/MM/yyyy", {
                  locale: fr,
                })}
              </TableCell>
              <TableCell>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-8 w-8 p-0">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => onViewDetails(company)}>
                      <Eye className="mr-2 h-4 w-4" />
                      Voir Détails
                    </DropdownMenuItem>
                    {!company.Verified && (
                      <DropdownMenuItem onClick={() => onVerify(company._id)}>
                        <CheckCircle className="mr-2 h-4 w-4" />
                        Vérifier
                      </DropdownMenuItem>
                    )}
                    <Dialog>
                      <DialogTrigger asChild>
                        <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                          <XCircle className="mr-2 h-4 w-4" />
                          Rejeter
                        </DropdownMenuItem>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Rejeter l'entreprise</DialogTitle>
                          <DialogDescription>
                            Veuillez indiquer la raison du rejet de cette
                            entreprise.
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div>
                            <Label htmlFor="reason">Raison du rejet</Label>
                            <Input
                              id="reason"
                              value={rejectReason}
                              onChange={(e) => setRejectReason(e.target.value)}
                              placeholder="Ex: Documents manquants, informations incorrectes..."
                            />
                          </div>
                        </div>
                        <DialogFooter>
                          <Button
                            variant="outline"
                            onClick={() => setRejectReason("")}
                          >
                            Annuler
                          </Button>
                          <Button
                            variant="destructive"
                            onClick={() => {
                              setSelectedCompanyId(company._id);
                              handleReject();
                            }}
                            disabled={!rejectReason.trim()}
                          >
                            Rejeter
                          </Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={() => onArchive(company._id, company.Active)}
                    >
                      <Archive className="mr-2 h-4 w-4" />
                      {company.Active ? "Archiver" : "Restaurer"}
                    </DropdownMenuItem>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <DropdownMenuItem
                          onSelect={(e) => e.preventDefault()}
                          className="text-destructive"
                        >
                          <Trash2 className="mr-2 h-4 w-4" />
                          Supprimer
                        </DropdownMenuItem>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>
                            Confirmer la suppression
                          </AlertDialogTitle>
                          <AlertDialogDescription>
                            Êtes-vous sûr de vouloir supprimer définitivement
                            cette entreprise ? Cette action est irréversible.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Annuler</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => onDelete(company._id)}
                            className="bg-destructive text-destructive-foreground"
                          >
                            Supprimer
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Page {page} sur {totalPages}
          </p>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange(page - 1)}
              disabled={page <= 1}
            >
              Précédent
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange(page + 1)}
              disabled={page >= totalPages}
            >
              Suivant
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
