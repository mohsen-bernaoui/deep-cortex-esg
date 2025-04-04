import { useState } from "react";
import { useCompanySelection } from "@/Hooks/Utility/use-Company-Selection";
import { useSelector } from "react-redux";
import { Search, BarChart2, FileText, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useVerificationDocuments } from "@/Hooks/Service/Owner/Use-Verifiaction-Documents";

import DocumentDetailDialog from "./Dialog/document-detail-dialog";
import VerificationDocumentSkeleton from "./Skeleton/VerificationDocumentSkeleton";
import type { VerificationDocument } from "@/Types/Company/Documents/Verification Document";
import DocumentsDashboard from "./Dashboard/documents-dashboard";
import DocumentsTable from "./Table/documents-table";
import DocumentUploadDialog from "./Dialog/UploadVerificationDocumentDialog";

const documentCategories = [
  "Documents Juridiques & Administratifs",
  "Documents Fiscaux & Comptables",
  "Documents Sociaux & RH",
  "Documents Bancaires & Financiers",
  "Certifications & Conformité",
] as const;

export default function VerificationDocumentsPage() {
  const {
    selectedCompanyId,
    userId,
    isLoading: isCompanyLoading,
  } = useCompanySelection();
  const verificationDocuments = useSelector(
    (state) => state.VerificationDocuments?.documents || []
  );
  const { refetch } = useVerificationDocuments(selectedCompanyId);

  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);
  const [selectedDocument, setSelectedDocument] =
    useState<VerificationDocument | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeView, setActiveView] = useState<"list" | "dashboard">("list");
  const [currentTab, setCurrentTab] = useState("all");

  const filteredDocuments = verificationDocuments.filter((doc) => {
    const matchesSearch =
      doc.Title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (doc.DocumentDescription || "")
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
    const matchesCategory = currentTab === "all" || doc.Category === currentTab;
    return matchesSearch && matchesCategory;
  });

  const handleViewDocument = (document: VerificationDocument) => {
    setSelectedDocument(document);
    setIsDetailOpen(true);
  };

  if (isCompanyLoading) {
    return <VerificationDocumentSkeleton />;
  }

  return (
    <div className="mx-auto py-8 px-4 md:px-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Documents de Vérification
          </h1>
          <p className="text-muted-foreground mt-1">
            Gérez les documents de vérification de votre entreprise
          </p>
        </div>

        <div className="flex items-center gap-2 mt-4 md:mt-0">
          <Button
            variant={activeView === "list" ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveView("list")}
          >
            <FileText className="h-4 w-4 mr-2" />
            Liste
          </Button>
          <Button
            variant={activeView === "dashboard" ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveView("dashboard")}
          >
            <BarChart2 className="h-4 w-4 mr-2" />
            Tableau de bord
          </Button>
          <Button onClick={() => setUploadDialogOpen(true)}>
            <Upload className="mr-2 h-4 w-4" />
            Téléverser
          </Button>
        </div>
      </div>

      <div className="mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Rechercher des documents..."
              className="pl-8"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      {activeView === "dashboard" ? (
        <DocumentsDashboard documents={verificationDocuments} />
      ) : (
        <Tabs
          defaultValue="all"
          value={currentTab}
          onValueChange={setCurrentTab}
          className="w-full"
        >
          <TabsList className="mb-4 flex flex-wrap">
            <TabsTrigger value="all">Tous les documents</TabsTrigger>
            {documentCategories.map((category) => (
              <TabsTrigger
                key={category}
                value={category}
                className="hidden md:inline-flex"
              >
                {category.split(" & ")[0]}
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value={currentTab}>
            <Card>
              <CardHeader>
                <CardTitle>
                  {currentTab === "all"
                    ? "Tous les documents de vérification"
                    : currentTab}
                </CardTitle>
                <CardDescription>
                  {currentTab === "all"
                    ? "Liste complète des documents téléversés pour votre entreprise"
                    : `Documents de la catégorie ${currentTab}`}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <DocumentsTable
                  documents={filteredDocuments}
                  onViewDocument={handleViewDocument}
                  refetch={refetch}
                  companyId={selectedCompanyId}
                />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      )}

      <DocumentUploadDialog
        open={uploadDialogOpen}
        onOpenChange={setUploadDialogOpen}
        companyId={selectedCompanyId}
        userId={userId}
        refetch={refetch}
        documentCategories={documentCategories}
      />

      {selectedDocument && (
        <DocumentDetailDialog
          document={verificationDocuments.find(
            (doc) => doc._id === selectedDocument._id
          )}
          open={isDetailOpen}
          onOpenChange={setIsDetailOpen}
        />
      )}
    </div>
  );
}
