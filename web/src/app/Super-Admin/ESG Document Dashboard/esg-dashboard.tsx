import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Progress } from "@/components/ui/progress";
import {
  FileText,
  FileSpreadsheet,
  FileCode,
  File,
  Eye,
  Download,
  Trash2,
  Search,
  Filter,
  X,
  BarChart3,
  PieChart,
  CheckCircle,
  Clock,
  XCircle,
  Building,
  Calendar,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { Pagination } from "@/components/ui/pagination";
import {
  useDeleteEsgDocument,
  useGetAllEsgDocuments,
  useGetEsgDocumentsStats,
} from "@/hooks/Service/ESG-Document/Use-ESG-Document";
import { DocumentApprovalModal } from "@/app/Super-Admin/ESG Document Dashboard/document-approval-modal";
import { DocumentDeleteModal } from "@/app/Super-Admin/ESG Document Dashboard/document-delete-modal";

export default function EsgDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [filters, setFilters] = useState({
    search: "",
    status: "",
    type: "",
    companyId: "",
    startDate: "",
    endDate: "",
    sortBy: "uploadedDate",
    sortOrder: "desc",
  });
  const [selectedDocument, setSelectedDocument] = useState<any>(null);
  const [approvalModalOpen, setApprovalModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  // Get stats for all companies
  const { data: stats, isLoading: statsLoading } = useGetEsgDocumentsStats();

  // Get all documents with pagination and filters
  const {
    data: documentsData,
    isLoading: documentsLoading,
    isFetching: documentsFetching,
  } = useGetAllEsgDocuments(page, limit, filters);

  // Delete document mutation
  const deleteMutation = useDeleteEsgDocument();

  // Handle filter changes
  const handleFilterChange = (key: string, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setPage(1); // Reset to first page when filters change
  };

  // Clear all filters
  const clearFilters = () => {
    setFilters({
      search: "",
      status: "",
      type: "",
      companyId: "",
      startDate: "",
      endDate: "",
      sortBy: "uploadedDate",
      sortOrder: "desc",
    });
    setPage(1);
  };

  // Handle sort change
  const handleSortChange = (column: string) => {
    setFilters((prev) => ({
      ...prev,
      sortBy: column,
      sortOrder:
        prev.sortBy === column && prev.sortOrder === "asc" ? "desc" : "asc",
    }));
  };

  // Handle document approval
  const handleViewDocument = (document: any) => {
    setSelectedDocument(document);
    setApprovalModalOpen(true);
  };

  // Handle document deletion
  const handleDeleteClick = (document: any) => {
    setSelectedDocument(document);
    setDeleteModalOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (selectedDocument) {
      await deleteMutation.mutateAsync({
        documentId: selectedDocument.id,
        userId: "current-user-id", // Replace with actual user ID
      });
      setDeleteModalOpen(false);
      setSelectedDocument(null);
    }
  };

  // Get document type icon
  const getDocumentTypeIcon = (type: string) => {
    switch (type) {
      case "PDF":
        return <FileText className="h-4 w-4 text-red-500" />;
      case "Word":
        return <FileText className="h-4 w-4 text-blue-500" />;
      case "Excel":
        return <FileSpreadsheet className="h-4 w-4 text-green-500" />;
      case "CSV":
        return <FileCode className="h-4 w-4 text-emerald-500" />;
      default:
        return <File className="h-4 w-4" />;
    }
  };

  // Get status badge
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "approved":
        return (
          <Badge className="bg-green-500 hover:bg-green-600">Validé</Badge>
        );
      case "rejected":
        return <Badge className="bg-red-500 hover:bg-red-600">Rejeté</Badge>;
      case "pending":
      default:
        return (
          <Badge
            variant="outline"
            className="text-amber-500 border-amber-500 hover:bg-amber-50"
          >
            En attente
          </Badge>
        );
    }
  };

  // Calculate completion percentage
  const calculateCompletionPercentage = () => {
    if (!stats) return 0;
    const total = stats.totalDocuments || 0;
    const approved = stats.approvedDocuments || 0;
    return total > 0 ? Math.round((approved / total) * 100) : 0;
  };

  // Format date
  const formatDate = (dateString: string) => {
    if (!dateString) return "N/A";
    return format(new Date(dateString), "d MMMM yyyy", { locale: fr });
  };

  // Check if any filters are active
  const hasActiveFilters = Object.values(filters).some(
    (value) => value !== "" && value !== "uploadedDate" && value !== "desc"
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col space-y-4 md:flex-row md:items-center md:justify-between md:space-y-0">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">
            Tableau de bord ESG
          </h2>
          <p className="text-muted-foreground">
            Gérez et analysez tous les documents ESG soumis par les entreprises.
          </p>
        </div>
      </div>

      <Tabs
        defaultValue="overview"
        value={activeTab}
        onValueChange={setActiveTab}
      >
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="overview">Vue d'ensemble</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          {statsLoading ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <Card key={i}>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <Skeleton className="h-5 w-24" />
                    <Skeleton className="h-4 w-4 rounded-full" />
                  </CardHeader>
                  <CardContent>
                    <Skeleton className="h-8 w-16" />
                    <Skeleton className="h-4 w-full mt-1" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    Total des documents
                  </CardTitle>
                  <FileText className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {stats?.totalDocuments || 0}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {stats?.recentDocuments || 0} nouveaux documents cette
                    semaine
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    Documents validés
                  </CardTitle>
                  <CheckCircle className="h-4 w-4 text-green-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {stats?.approvedDocuments || 0}
                  </div>
                  <div className="mt-2">
                    <Progress
                      value={calculateCompletionPercentage()}
                      className="h-2"
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      {calculateCompletionPercentage()}% du total
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    En attente de validation
                  </CardTitle>
                  <Clock className="h-4 w-4 text-amber-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {stats?.pendingDocuments || 0}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {Math.round(
                      ((stats?.pendingDocuments || 0) /
                        (stats?.totalDocuments || 1)) *
                        100
                    )}
                    % du total
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    Documents rejetés
                  </CardTitle>
                  <XCircle className="h-4 w-4 text-red-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {stats?.rejectedDocuments || 0}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {Math.round(
                      ((stats?.rejectedDocuments || 0) /
                        (stats?.totalDocuments || 1)) *
                        100
                    )}
                    % du total
                  </p>
                </CardContent>
              </Card>
            </div>
          )}

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <Card className="col-span-4">
              <CardHeader>
                <CardTitle>Activité des documents</CardTitle>
                <CardDescription>
                  Nombre de documents soumis au cours des 30 derniers jours
                </CardDescription>
              </CardHeader>
              <CardContent className="pl-2">
                {statsLoading ? (
                  <Skeleton className="h-[200px] w-full" />
                ) : (
                  <div className="h-[200px] flex items-center justify-center">
                    <BarChart3 className="h-16 w-16 text-muted-foreground/50" />
                    <p className="text-sm text-muted-foreground ml-2">
                      Graphique d'activité des documents
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="col-span-3">
              <CardHeader>
                <CardTitle>Répartition par type</CardTitle>
                <CardDescription>
                  Distribution des documents par type de fichier
                </CardDescription>
              </CardHeader>
              <CardContent>
                {statsLoading ? (
                  <Skeleton className="h-[200px] w-full" />
                ) : (
                  <div className="h-[200px] flex items-center justify-center">
                    <PieChart className="h-16 w-16 text-muted-foreground/50" />
                    <p className="text-sm text-muted-foreground ml-2">
                      Graphique de répartition par type
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card className="col-span-2">
              <CardHeader>
                <CardTitle>Documents récents</CardTitle>
                <CardDescription>
                  Les 5 derniers documents soumis
                </CardDescription>
              </CardHeader>
              <CardContent>
                {statsLoading ? (
                  <div className="space-y-2">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Skeleton key={i} className="h-12 w-full" />
                    ))}
                  </div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Document</TableHead>
                        <TableHead>Entreprise</TableHead>
                        <TableHead>Statut</TableHead>
                        <TableHead>Date</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {stats?.recentDocumentsList
                        ?.slice(0, 5)
                        .map((doc: any) => (
                          <TableRow key={doc.id}>
                            <TableCell className="font-medium">
                              <div className="flex items-center gap-2">
                                {getDocumentTypeIcon(doc.type)}
                                <span className="truncate max-w-[150px]">
                                  {doc.title}
                                </span>
                              </div>
                            </TableCell>
                            <TableCell>{doc.companyName || "N/A"}</TableCell>
                            <TableCell>{getStatusBadge(doc.status)}</TableCell>
                            <TableCell>
                              {formatDate(doc.uploadedDate)}
                            </TableCell>
                          </TableRow>
                        ))}
                      {(!stats?.recentDocumentsList ||
                        stats.recentDocumentsList.length === 0) && (
                        <TableRow>
                          <TableCell
                            colSpan={4}
                            className="text-center py-4 text-muted-foreground"
                          >
                            Aucun document récent
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
              <CardFooter>
                <Button
                  variant="outline"
                  size="sm"
                  className="ml-auto"
                  onClick={() => setActiveTab("documents")}
                >
                  Voir tous les documents
                </Button>
              </CardFooter>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Top entreprises</CardTitle>
                <CardDescription>
                  Entreprises avec le plus de documents
                </CardDescription>
              </CardHeader>
              <CardContent>
                {statsLoading ? (
                  <div className="space-y-2">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Skeleton key={i} className="h-12 w-full" />
                    ))}
                  </div>
                ) : (
                  <div className="space-y-4">
                    {stats?.topCompanies?.slice(0, 5).map((company: any) => (
                      <div
                        key={company.id}
                        className="flex items-center justify-between"
                      >
                        <div className="flex items-center gap-2">
                          <Building className="h-4 w-4 text-muted-foreground" />
                          <span className="font-medium">{company.name}</span>
                        </div>
                        <Badge variant="outline">
                          {company.documentCount} docs
                        </Badge>
                      </div>
                    ))}
                    {(!stats?.topCompanies ||
                      stats.topCompanies.length === 0) && (
                      <div className="text-center py-4 text-muted-foreground">
                        Aucune donnée disponible
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="documents" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Tous les documents ESG</CardTitle>
              <CardDescription>
                Gérez et filtrez tous les documents ESG soumis par les
                entreprises.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Filters */}
              <div className="flex flex-col space-y-4 md:flex-row md:items-end md:space-x-4 md:space-y-0">
                <div className="flex-1 space-y-2">
                  <label className="text-sm font-medium">Recherche</label>
                  <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                      type="search"
                      placeholder="Rechercher par titre, description..."
                      className="pl-8"
                      value={filters.search}
                      onChange={(e) =>
                        handleFilterChange("search", e.target.value)
                      }
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 md:w-2/3">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Statut</label>
                    <Select
                      value={filters.status}
                      onValueChange={(value) =>
                        handleFilterChange("status", value)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Tous les statuts" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Tous les statuts</SelectItem>
                        <SelectItem value="pending">En attente</SelectItem>
                        <SelectItem value="approved">Validés</SelectItem>
                        <SelectItem value="rejected">Rejetés</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Type</label>
                    <Select
                      value={filters.type}
                      onValueChange={(value) =>
                        handleFilterChange("type", value)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Tous les types" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Tous les types</SelectItem>
                        <SelectItem value="PDF">PDF</SelectItem>
                        <SelectItem value="Word">Word</SelectItem>
                        <SelectItem value="Excel">Excel</SelectItem>
                        <SelectItem value="CSV">CSV</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <Button
                    variant="outline"
                    size="icon"
                    className="shrink-0"
                    onClick={() => {
                      // Additional filters modal or dropdown
                    }}
                  >
                    <Filter className="h-4 w-4" />
                  </Button>

                  {hasActiveFilters && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={clearFilters}
                      className="shrink-0"
                    >
                      <X className="h-4 w-4 mr-2" />
                      Réinitialiser
                    </Button>
                  )}
                </div>
              </div>

              {/* Documents Table */}
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[300px]">
                        <div
                          className="flex items-center cursor-pointer"
                          onClick={() => handleSortChange("title")}
                        >
                          Document
                          {filters.sortBy === "title" &&
                            (filters.sortOrder === "asc" ? (
                              <ChevronUp className="ml-1 h-4 w-4" />
                            ) : (
                              <ChevronDown className="ml-1 h-4 w-4" />
                            ))}
                        </div>
                      </TableHead>
                      <TableHead>
                        <div
                          className="flex items-center cursor-pointer"
                          onClick={() => handleSortChange("companyName")}
                        >
                          Entreprise
                          {filters.sortBy === "companyName" &&
                            (filters.sortOrder === "asc" ? (
                              <ChevronUp className="ml-1 h-4 w-4" />
                            ) : (
                              <ChevronDown className="ml-1 h-4 w-4" />
                            ))}
                        </div>
                      </TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>
                        <div
                          className="flex items-center cursor-pointer"
                          onClick={() => handleSortChange("status")}
                        >
                          Statut
                          {filters.sortBy === "status" &&
                            (filters.sortOrder === "asc" ? (
                              <ChevronUp className="ml-1 h-4 w-4" />
                            ) : (
                              <ChevronDown className="ml-1 h-4 w-4" />
                            ))}
                        </div>
                      </TableHead>
                      <TableHead>
                        <div
                          className="flex items-center cursor-pointer"
                          onClick={() => handleSortChange("uploadedDate")}
                        >
                          Date
                          {filters.sortBy === "uploadedDate" &&
                            (filters.sortOrder === "asc" ? (
                              <ChevronUp className="ml-1 h-4 w-4" />
                            ) : (
                              <ChevronDown className="ml-1 h-4 w-4" />
                            ))}
                        </div>
                      </TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {documentsLoading ? (
                      Array.from({ length: 5 }).map((_, i) => (
                        <TableRow key={i}>
                          <TableCell>
                            <Skeleton className="h-6 w-[250px]" />
                          </TableCell>
                          <TableCell>
                            <Skeleton className="h-6 w-[120px]" />
                          </TableCell>
                          <TableCell>
                            <Skeleton className="h-6 w-[80px]" />
                          </TableCell>
                          <TableCell>
                            <Skeleton className="h-6 w-[80px]" />
                          </TableCell>
                          <TableCell>
                            <Skeleton className="h-6 w-[100px]" />
                          </TableCell>
                          <TableCell>
                            <Skeleton className="h-6 w-[100px]" />
                          </TableCell>
                        </TableRow>
                      ))
                    ) : documentsData?.documents?.length > 0 ? (
                      documentsData.documents.map((doc: any) => (
                        <TableRow key={doc.id}>
                          <TableCell className="font-medium">
                            <div className="flex items-center gap-2">
                              {getDocumentTypeIcon(doc.type)}
                              <span className="truncate max-w-[250px]">
                                {doc.title}
                              </span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Building className="h-4 w-4 text-muted-foreground" />
                              <span>{doc.companyName || "N/A"}</span>
                            </div>
                          </TableCell>
                          <TableCell>{doc.type}</TableCell>
                          <TableCell>{getStatusBadge(doc.status)}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Calendar className="h-4 w-4 text-muted-foreground" />
                              <span>{formatDate(doc.uploadedDate)}</span>
                            </div>
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-2">
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleViewDocument(doc)}
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                              {doc.url && (
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={() => window.open(doc.url, "_blank")}
                                >
                                  <Download className="h-4 w-4" />
                                </Button>
                              )}
                              <Button
                                variant="ghost"
                                size="icon"
                                className="text-destructive"
                                onClick={() => handleDeleteClick(doc)}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell
                          colSpan={6}
                          className="text-center py-6 text-muted-foreground"
                        >
                          Aucun document trouvé
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>

              {/* Pagination */}
              {documentsData?.totalPages > 0 && (
                <div className="flex items-center justify-between">
                  <div className="text-sm text-muted-foreground">
                    Affichage de {(page - 1) * limit + 1} à{" "}
                    {Math.min(page * limit, documentsData.totalDocuments)} sur{" "}
                    {documentsData.totalDocuments} documents
                  </div>
                  <Pagination
                    currentPage={page}
                    totalPages={documentsData.totalPages}
                    onPageChange={setPage}
                  />
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Document Approval Modal */}
      {selectedDocument && (
        <DocumentApprovalModal
          isOpen={approvalModalOpen}
          onClose={() => {
            setApprovalModalOpen(false);
            setSelectedDocument(null);
          }}
          document={selectedDocument}
          userId="current-user-id" // Replace with actual user ID
        />
      )}

      {/* Document Delete Modal */}
      {selectedDocument && (
        <DocumentDeleteModal
          isOpen={deleteModalOpen}
          onClose={() => {
            setDeleteModalOpen(false);
            setSelectedDocument(null);
          }}
          onConfirm={handleDeleteConfirm}
          documentTitle={selectedDocument.title}
        />
      )}
    </div>
  );
}
