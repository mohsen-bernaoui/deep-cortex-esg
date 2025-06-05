"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search } from "lucide-react";
import { CompaniesTable } from "./companies-table";
import { CompanyCreateModal } from "./company-create-modal";
import { CompanyDetailsModal } from "./company-details-modal";
import {
  useGetAllCompanies,
  useVerifyCompany,
  useRejectCompany,
  useArchiveCompany,
  useRestoreCompany,
  useDeleteCompany,
} from "@/Hooks/Service/Super Admin/Use-Company";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function CompaniesManagement() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedVerified, setSelectedVerified] = useState<string>("");
  const [selectedActive, setSelectedActive] = useState<string>("");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState<any>(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [page, setPage] = useState(1);

  const {
    data: companiesData,
    isLoading,
    refetch,
  } = useGetAllCompanies({
    verified: selectedVerified ? selectedVerified === "true" : undefined,
    active: selectedActive ? selectedActive === "true" : undefined,
    page,
    limit: 10,
  });

  const verifyCompany = useVerifyCompany();
  const rejectCompany = useRejectCompany();
  const archiveCompany = useArchiveCompany();
  const restoreCompany = useRestoreCompany();
  const deleteCompany = useDeleteCompany();

  const handleVerifyCompany = async (companyId: string) => {
    try {
      await verifyCompany.mutateAsync(companyId);
      refetch();
    } catch (error) {
      console.error("Error verifying company:", error);
    }
  };

  const handleRejectCompany = async (companyId: string, reason: string) => {
    try {
      await rejectCompany.mutateAsync({ companyId, reason });
      refetch();
    } catch (error) {
      console.error("Error rejecting company:", error);
    }
  };

  const handleArchiveCompany = async (companyId: string, isActive: boolean) => {
    try {
      if (isActive) {
        await archiveCompany.mutateAsync(companyId);
      } else {
        await restoreCompany.mutateAsync(companyId);
      }
      refetch();
    } catch (error) {
      console.error("Error archiving/restoring company:", error);
    }
  };

  const handleDeleteCompany = async (companyId: string) => {
    try {
      await deleteCompany.mutateAsync(companyId);
      refetch();
    } catch (error) {
      console.error("Error deleting company:", error);
    }
  };

  const handleViewDetails = (company: any) => {
    setSelectedCompany(company);
    setIsDetailsModalOpen(true);
  };

  return (
    <div className="flex flex-1 flex-col gap-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Gestion des Entreprises
          </h1>
          <p className="text-muted-foreground">
            Gérez les entreprises et leur statut de vérification (
            {companiesData?.data?.length || 0} entreprises)
          </p>
        </div>
        <Button onClick={() => setIsCreateModalOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Nouvelle Entreprise
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Entreprises</CardTitle>
          <CardDescription>
            Liste de toutes les entreprises enregistrées sur la plateforme
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-2 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Rechercher une entreprise..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8"
              />
            </div>
            <Select
              value={selectedVerified}
              onValueChange={setSelectedVerified}
            >
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Statut vérification" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les statuts</SelectItem>
                <SelectItem value="true">Vérifiées</SelectItem>
                <SelectItem value="false">Non vérifiées</SelectItem>
              </SelectContent>
            </Select>
            <Select value={selectedActive} onValueChange={setSelectedActive}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Statut activité" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les statuts</SelectItem>
                <SelectItem value="true">Actives</SelectItem>
                <SelectItem value="false">Inactives</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <CompaniesTable
            data={companiesData?.data || []}
            isLoading={isLoading}
            page={page}
            totalPages={companiesData?.totalPages || 1}
            onPageChange={setPage}
            onVerify={handleVerifyCompany}
            onReject={handleRejectCompany}
            onArchive={handleArchiveCompany}
            onDelete={handleDeleteCompany}
            onViewDetails={handleViewDetails}
          />
        </CardContent>
      </Card>

      <CompanyCreateModal
        open={isCreateModalOpen}
        onOpenChange={setIsCreateModalOpen}
        onSuccess={refetch}
      />
      <CompanyDetailsModal
        open={isDetailsModalOpen}
        onOpenChange={setIsDetailsModalOpen}
        company={selectedCompany}
        onUpdate={refetch}
      />
    </div>
  );
}
