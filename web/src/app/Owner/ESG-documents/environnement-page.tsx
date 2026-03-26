import { useState } from "react";

import { useCompanySelection } from "@/Hooks/Utility/use-Company-Selection";
import { useEsgDocuments } from "@/Hooks/Service/Owner/Use-ESG-Document";
import EsgDocumentSkeleton from "./Skeleton/esg-document-skeleton";
import EsgDocumentUploadDialog from "./Detail/esg-document-upload-dialog";
import EsgDocumentDashboard from "./Dashboard/esg-document-dashboard";

export default function EsgDocumentsEnvironnementPage() {
  const {
    selectedCompanyId,
    userId,
    isLoading: isCompanyLoading,
  } = useCompanySelection();

  const { data: allDocuments, isLoading: isDocumentsLoading } =
    useEsgDocuments(selectedCompanyId);

  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);

  const documents = (allDocuments ?? []).filter(
    (doc) => doc.category === "Environnement"
  );

  const isLoading = isCompanyLoading || isDocumentsLoading;

  if (isLoading) {
    return <EsgDocumentSkeleton />;
  }

  return (
    <div className="container mx-auto py-8 px-4 md:px-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Documents ESG — Environnement
          </h1>
          <p className="text-muted-foreground mt-1">
            Documents relatifs à l'impact environnemental de votre entreprise
            (émissions, énergie, ressources naturelles)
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
        documents={documents}
        isLoading={isLoading}
        onUpload={() => setUploadDialogOpen(true)}
      />
    </div>
  );
}
