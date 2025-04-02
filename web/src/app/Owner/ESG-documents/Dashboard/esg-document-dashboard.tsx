import { useState, useMemo } from "react";
import { useSelector } from "react-redux";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Leaf, Users, Building, FileText } from "lucide-react";
import EsgDocumentTable from "./Table/esg-document-table";
import EsgDocumentEmptyState from "./esg-document-empty-state";
import EsgDocumentDetailDialog from "../Detail/esg-document-detail-dialog";
import EsgDocumentFilters from "./Table/esg-document-filters";
import type { EsgSubDocument } from "@/Types/Company/Documents/E S G/Esg Sub Document";
import { RootState } from "@/Redux/Store";

const esgCategories = ["Environnement", "Social", "Gouvernance"] as const;

interface EsgDocumentDashboardProps {
  documents: EsgSubDocument[];
  isLoading: boolean;
  onUpload: () => void;
}

export default function EsgDocumentDashboard({
  documents,
  isLoading,
  onUpload,
}: EsgDocumentDashboardProps) {
  const [selectedDocument, setSelectedDocument] =
    useState<EsgSubDocument | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const filters = useSelector((state: RootState) => state.ESGDocument.filters);

  const handleViewDocument = (document: EsgSubDocument) => {
    setSelectedDocument(document);
    setIsDetailOpen(true);
  };

  const filteredDocuments = useMemo(() => {
    return documents.filter((doc) => {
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
  }, [documents, filters]);

  const getCategoryDocuments = (category: string) => {
    return filteredDocuments.filter((doc) => doc.category === category);
  };

  const getDocumentStats = () => {
    const total = documents.length;
    const environment = documents.filter(
      (doc) => doc.category === "Environnement"
    ).length;
    const social = documents.filter((doc) => doc.category === "Social").length;
    const governance = documents.filter(
      (doc) => doc.category === "Gouvernance"
    ).length;
    const pending = documents.filter((doc) => doc.Status === "pending").length;
    const approved = documents.filter(
      (doc) => doc.Status === "approved"
    ).length;
    const rejected = documents.filter(
      (doc) => doc.Status === "rejected"
    ).length;

    return {
      total,
      environment,
      social,
      governance,
      pending,
      approved,
      rejected,
    };
  };

  const stats = getDocumentStats();

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">
              Total Documents
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center">
              <FileText className="h-5 w-5 text-muted-foreground mr-2" />
              <div className="text-2xl font-bold">{stats.total}</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Environnement</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center">
              <Leaf className="h-5 w-5 text-emerald-500 mr-2" />
              <div className="text-2xl font-bold">{stats.environment}</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Social</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center">
              <Users className="h-5 w-5 text-blue-500 mr-2" />
              <div className="text-2xl font-bold">{stats.social}</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Gouvernance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center">
              <Building className="h-5 w-5 text-purple-500 mr-2" />
              <div className="text-2xl font-bold">{stats.governance}</div>
            </div>
          </CardContent>
        </Card>
      </div>

      <EsgDocumentFilters />

      <Tabs defaultValue="all" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="all">Tous les documents</TabsTrigger>
          {esgCategories.map((category) => (
            <TabsTrigger key={category} value={category}>
              {category}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="all">
          <Card>
            <CardHeader>
              <CardTitle>Tous les documents ESG</CardTitle>
              <CardDescription>
                Liste complète des documents ESG téléversés pour votre
                entreprise
              </CardDescription>
            </CardHeader>
            <CardContent>
              {filteredDocuments.length > 0 ? (
                <EsgDocumentTable
                  documents={filteredDocuments}
                  onViewDocument={handleViewDocument}
                />
              ) : (
                <EsgDocumentEmptyState
                  onUpload={onUpload}
                  message={
                    filters.searchTerm ||
                    filters.category ||
                    filters.subCategory ||
                    filters.status ||
                    filters.quarter ||
                    filters.year
                      ? "Aucun document ne correspond à vos critères de recherche."
                      : "Vous n'avez pas encore téléversé de documents ESG."
                  }
                />
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {esgCategories.map((category) => (
          <TabsContent key={category} value={category}>
            <Card>
              <CardHeader>
                <CardTitle>{category}</CardTitle>
                <CardDescription>
                  Documents de la catégorie {category}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {getCategoryDocuments(category).length > 0 ? (
                  <EsgDocumentTable
                    documents={getCategoryDocuments(category)}
                    onViewDocument={handleViewDocument}
                  />
                ) : (
                  <EsgDocumentEmptyState
                    onUpload={onUpload}
                    message={
                      filters.searchTerm ||
                      filters.subCategory ||
                      filters.status ||
                      filters.quarter ||
                      filters.year
                        ? "Aucun document ne correspond à vos critères de recherche dans cette catégorie."
                        : `Vous n'avez pas encore téléversé de documents dans la catégorie ${category}.`
                    }
                  />
                )}
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>

      {selectedDocument && (
        <EsgDocumentDetailDialog
          document={selectedDocument}
          open={isDetailOpen}
          onOpenChange={setIsDetailOpen}
        />
      )}
    </div>
  );
}
