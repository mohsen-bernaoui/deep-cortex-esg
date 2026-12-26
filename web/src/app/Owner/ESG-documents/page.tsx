import { useState } from "react";
import { useSelector } from "react-redux";

import { useCompanySelection } from "@/Hooks/Utility/use-Company-Selection";
import { useEsgDocuments } from "@/Hooks/Service/Owner/Use-ESG-Document";
import EsgDocumentSkeleton from "./Skeleton/esg-document-skeleton";
import EsgDocumentUploadDialog from "./Detail/esg-document-upload-dialog";
import EsgDocumentDashboard from "./Dashboard/esg-document-dashboard";
import { RootState } from "@/Redux/Store";

export default function EsgDocumentsPage() {
  const {
    selectedCompanyId,
    userId,
    isLoading: isCompanyLoading,
  } = useCompanySelection();

  const {
    data: documents,
    isLoading: isDocumentsLoading,
    refetch,
  } = useEsgDocuments(selectedCompanyId);

  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);

  const filteredDocuments = useSelector((state: RootState) => {
    const allDocs = state.ESGDocument.documents;
    const filters = state.ESGDocument.filters;

    return allDocs.filter((doc) => {
      // Apply category filter
      if (filters.category && doc.category !== filters.category) {
        return false;
      }

      // Apply subcategory filter
      if (filters.subCategory && doc.subCategory !== filters.subCategory) {
        return false;
      }

      // Apply status filter
      if (filters.status && doc.Status !== filters.status) {
        return false;
      }

      // Apply quarter filter
      if (filters.quarter && doc.Quarter !== filters.quarter) {
        return false;
      }

      // Apply year filter
      if (filters.year && doc.Year !== filters.year) {
        return false;
      }

      // Apply search term
      if (filters.searchTerm) {
        const searchLower = filters.searchTerm.toLowerCase();
        return (
          doc.Title.toLowerCase().includes(searchLower) ||
          (doc.DocumentDescription &&
            doc.DocumentDescription.toLowerCase().includes(searchLower)) ||
          doc.category.toLowerCase().includes(searchLower) ||
          doc.subCategory.toLowerCase().includes(searchLower)
        );
      }

      return true;
    });
  });

  const isLoading = isCompanyLoading || isDocumentsLoading;

  if (isLoading) {
    return <EsgDocumentSkeleton />;
  }

  const handleOpenUploadDialog = () => {
    setUploadDialogOpen(true);
  };

  return (
    <div className="container mx-auto py-8 px-4 md:px-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Documents ESG</h1>
          <p className="text-muted-foreground mt-1">
            Gérez les documents environnementaux, sociaux et de gouvernance de
            votre entreprise
          </p>
        </div>

        {selectedCompanyId && userId && (
          <EsgDocumentUploadDialog
            companyId={selectedCompanyId}
            userId={userId}
          />
        )}
      </div>

      <EsgDocumentDashboard
        documents={documents || []}
        isLoading={isLoading}
        onUpload={handleOpenUploadDialog}
      />
    </div>
  );
}
