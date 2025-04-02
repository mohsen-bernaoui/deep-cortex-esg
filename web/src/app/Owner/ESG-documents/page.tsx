import type React from "react";

import { useState } from "react";
import { useCompanySelection } from "@/Hooks/Utility/use-Company-Selection";

import type { EsgSubDocument } from "@/Types/Company/Documents/E S G/Esg Sub Document";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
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
import { Badge } from "@/components/ui/badge";
import {
  Eye,
  Trash2,
  Upload,
  FileText,
  Leaf,
  Users,
  Building,
} from "lucide-react";
import DocumentDetailDialog from "./Detail/esg-document-detail-dialog";
import EsgDocumentSkeleton from "./Skeleton/esg-document-skeleton";
import {
  useDeleteEsgSubDocument,
  useEsgDocuments,
  useUploadEsgSubDocument,
} from "@/Hooks/Service/Owner/Use-ESG-Document";

const esgCategories = ["Environnement", "Social", "Gouvernance"] as const;

const quarters = ["Q1", "Q2", "Q3", "Q4"] as const;
const currentYear = new Date().getFullYear();
const years = Array.from({ length: 26 }, (_, i) => currentYear - i);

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
  const { mutate: uploadDocument, isLoading: isUploading } =
    useUploadEsgSubDocument();
  const { mutate: deleteDocument, isLoading: isDeleting } =
    useDeleteEsgSubDocument();

  const [selectedDocument, setSelectedDocument] =
    useState<EsgSubDocument | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof esgCategories)[number]>("Environnement");
  const [selectedSubCategory, setSelectedSubCategory] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    category: "Environnement" as (typeof esgCategories)[number],
    subCategory: "",
    description: "",
    quarter: "Q1" as (typeof quarters)[number],
    year: currentYear,
    file: null as File | null,
  });

  const getSubCategories = (category: (typeof esgCategories)[number]) => {
    switch (category) {
      case "Environnement":
        return [
          "ConsommationEnergetique",
          "IntensiteEnergetique",
          "MixEnergetique",
          "EauEffluents",
          "EmissionsGES",
          "EffluentsDechetsMatieres",
          "Biodiversite",
        ];
      case "Social":
        return [
          "RemunerationEgalite",
          "EmploiDiversite",
          "DiversiteEgaliteDesChances",
          "LutteDiscrimination",
          "SanteSecuriteTravail",
          "PolitiqueGeneralSST",
          "DroitsHommeTravail",
          "FormationDeveloppement",
          "EngagementCommunautaire",
        ];
      case "Gouvernance":
        return [
          "DiversiteDirigeants",
          "IndependanceCA",
          "RemunerationDirigeants",
          "AccordsNegociations",
          "EvaluationFournisseurs",
          "EthiqueLutteCorruption",
          "ProtectionDonnees",
          "PrinceEgalite",
          "ImplicationPartiesPrenantes",
          "AchatsResponsables",
          "ReportingESG",
        ];
      default:
        return [];
    }
  };

  const getSubCategoryFields = (
    category: (typeof esgCategories)[number],
    subCategory: string
  ) => {
    // This would be expanded with actual fields for each subcategory
    // For now, returning a simplified list
    return [
      "facturesElectriciteGazCarburant",
      "relevesConsommationEnergetique",
      "certificatsAuditEnergetique",
    ];
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData({
        ...formData,
        file: e.target.files[0],
      });
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleCategoryChange = (value: string) => {
    setFormData({
      ...formData,
      category: value as (typeof esgCategories)[number],
      subCategory: "",
    });
    setSelectedCategory(value as (typeof esgCategories)[number]);
  };

  const handleSubCategoryChange = (value: string) => {
    setFormData({
      ...formData,
      subCategory: value,
    });
    setSelectedSubCategory(value);
  };

  const handleQuarterChange = (value: string) => {
    setFormData({
      ...formData,
      quarter: value as (typeof quarters)[number],
    });
  };

  const handleYearChange = (value: string) => {
    setFormData({
      ...formData,
      year: Number.parseInt(value),
    });
  };

  const handleUpload = () => {
    if (
      !formData.file ||
      !formData.title ||
      !formData.category ||
      !formData.subCategory ||
      !selectedCompanyId ||
      !userId
    ) {
      return;
    }

    const documentData = new FormData();
    documentData.append("file", formData.file);
    documentData.append("title", formData.title);
    documentData.append("category", formData.category);
    documentData.append("subCategory", formData.subCategory);
    documentData.append("companyId", selectedCompanyId);
    documentData.append("uploadedBy", userId);
    documentData.append("quarter", formData.quarter);
    documentData.append("year", formData.year.toString());

    if (formData.description) {
      documentData.append("documentDescription", formData.description);
    }

    uploadDocument(documentData, {
      onSuccess: () => {
        setUploadDialogOpen(false);
        setFormData({
          title: "",
          category: "Environnement",
          subCategory: "",
          description: "",
          quarter: "Q1",
          year: currentYear,
          file: null,
        });
        refetch();
      },
    });
  };

  const handleDelete = () => {
    if (!selectedDocument) return;

    deleteDocument(
      {
        documentId: selectedDocument._id,
        companyId: selectedCompanyId as string,
        category: selectedDocument.category,
        subCategory: selectedDocument.subCategory,
      },
      {
        onSuccess: () => {
          setDeleteDialogOpen(false);
          setSelectedDocument(null);
          refetch();
        },
      }
    );
  };

  const handleViewDocument = (document: EsgSubDocument) => {
    setSelectedDocument(document);
    setIsDetailOpen(true);
  };

  const handleDeleteClick = (document: EsgSubDocument) => {
    setSelectedDocument(document);
    setDeleteDialogOpen(true);
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Environnement":
        return <Leaf className="h-4 w-4" />;
      case "Social":
        return <Users className="h-4 w-4" />;
      case "Gouvernance":
        return <Building className="h-4 w-4" />;
      default:
        return <FileText className="h-4 w-4" />;
    }
  };

  const isLoading = isCompanyLoading || isDocumentsLoading;

  if (isCompanyLoading) {
    return <EsgDocumentSkeleton />;
  }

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

        <Dialog open={uploadDialogOpen} onOpenChange={setUploadDialogOpen}>
          <DialogTrigger asChild>
            <Button className="mt-4 md:mt-0">
              <Upload className="mr-2 h-4 w-4" />
              Téléverser un document
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[550px]">
            <DialogHeader>
              <DialogTitle>Téléverser un nouveau document ESG</DialogTitle>
              <DialogDescription>
                Ajoutez un document ESG pour votre entreprise.
              </DialogDescription>
            </DialogHeader>

            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="title">Titre du document</Label>
                <Input
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="Entrez le titre du document"
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="category">Catégorie ESG</Label>
                <Select
                  value={formData.category}
                  onValueChange={handleCategoryChange}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionnez une catégorie" />
                  </SelectTrigger>
                  <SelectContent>
                    {esgCategories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="subCategory">Sous-catégorie</Label>
                <Select
                  value={formData.subCategory}
                  onValueChange={handleSubCategoryChange}
                  disabled={!formData.category}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionnez une sous-catégorie" />
                  </SelectTrigger>
                  <SelectContent>
                    {getSubCategories(formData.category).map((subCategory) => (
                      <SelectItem key={subCategory} value={subCategory}>
                        {subCategory}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="quarter">Trimestre</Label>
                  <Select
                    value={formData.quarter}
                    onValueChange={handleQuarterChange}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Trimestre" />
                    </SelectTrigger>
                    <SelectContent>
                      {quarters.map((quarter) => (
                        <SelectItem key={quarter} value={quarter}>
                          {quarter}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="year">Année</Label>
                  <Select
                    value={formData.year.toString()}
                    onValueChange={handleYearChange}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Année" />
                    </SelectTrigger>
                    <SelectContent>
                      {years.map((year) => (
                        <SelectItem key={year} value={year.toString()}>
                          {year}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="description">Description (optionnelle)</Label>
                <Textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Décrivez le contenu du document"
                  rows={3}
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="file">Fichier</Label>
                <Input
                  id="file"
                  type="file"
                  accept=".pdf,.doc,.docx,.xls,.xlsx,.csv"
                  onChange={handleFileChange}
                />
                <p className="text-sm text-muted-foreground">
                  Formats acceptés: PDF, Word, Excel, CSV
                </p>
              </div>
            </div>

            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setUploadDialogOpen(false)}
              >
                Annuler
              </Button>
              <Button
                onClick={handleUpload}
                disabled={
                  !formData.file ||
                  !formData.title ||
                  !formData.category ||
                  !formData.subCategory ||
                  isUploading
                }
              >
                {isUploading ? "Téléversement..." : "Téléverser"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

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
              {isDocumentsLoading ? (
                <div className="space-y-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <div key={i} className="flex items-center space-x-4">
                      <Skeleton className="h-12 w-12" />
                      <div className="space-y-2">
                        <Skeleton className="h-4 w-[250px]" />
                        <Skeleton className="h-4 w-[200px]" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : documents && documents.length > 0 ? (
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Titre</TableHead>
                        <TableHead className="hidden md:table-cell">
                          Catégorie
                        </TableHead>
                        <TableHead className="hidden md:table-cell">
                          Période
                        </TableHead>
                        <TableHead className="hidden md:table-cell">
                          Statut
                        </TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {documents.map((document) => (
                        <TableRow key={document._id}>
                          <TableCell className="font-medium">
                            <div className="flex items-center">
                              {getCategoryIcon(document.category)}
                              <span className="ml-2 truncate max-w-[200px]">
                                {document.Title}
                              </span>
                            </div>
                          </TableCell>
                          <TableCell className="hidden md:table-cell">
                            <Badge variant="outline">{document.category}</Badge>
                          </TableCell>
                          <TableCell className="hidden md:table-cell">
                            {document.Quarter} {document.Year}
                          </TableCell>
                          <TableCell className="hidden md:table-cell">
                            <Badge
                              variant={
                                document.Status === "approved"
                                  ? "success"
                                  : document.Status === "rejected"
                                  ? "destructive"
                                  : "secondary"
                              }
                            >
                              {document.Status === "approved"
                                ? "Approuvé"
                                : document.Status === "rejected"
                                ? "Rejeté"
                                : "En attente"}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-2">
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleViewDocument(document)}
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleDeleteClick(document)}
                              >
                                <Trash2 className="h-4 w-4" />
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
                  <FileText className="h-12 w-12 text-muted-foreground mb-4" />
                  <h3 className="text-lg font-medium">Aucun document</h3>
                  <p className="text-muted-foreground mt-1 mb-4">
                    Vous n'avez pas encore téléversé de documents ESG.
                  </p>
                  <Button onClick={() => setUploadDialogOpen(true)}>
                    <Upload className="mr-2 h-4 w-4" />
                    Téléverser un document
                  </Button>
                </div>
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
                {isDocumentsLoading ? (
                  <div className="space-y-3">
                    {Array.from({ length: 3 }).map((_, i) => (
                      <div key={i} className="flex items-center space-x-4">
                        <Skeleton className="h-12 w-12" />
                        <div className="space-y-2">
                          <Skeleton className="h-4 w-[250px]" />
                          <Skeleton className="h-4 w-[200px]" />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : documents &&
                  documents.filter((doc) => doc.category === category).length >
                    0 ? (
                  <div className="rounded-md border">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Titre</TableHead>
                          <TableHead className="hidden md:table-cell">
                            Sous-catégorie
                          </TableHead>
                          <TableHead className="hidden md:table-cell">
                            Période
                          </TableHead>
                          <TableHead className="hidden md:table-cell">
                            Statut
                          </TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {documents
                          .filter((doc) => doc.category === category)
                          .map((document) => (
                            <TableRow key={document._id}>
                              <TableCell className="font-medium">
                                <div className="flex items-center">
                                  {getCategoryIcon(category)}
                                  <span className="ml-2 truncate max-w-[200px]">
                                    {document.Title}
                                  </span>
                                </div>
                              </TableCell>
                              <TableCell className="hidden md:table-cell">
                                {document.subCategory}
                              </TableCell>
                              <TableCell className="hidden md:table-cell">
                                {document.Quarter} {document.Year}
                              </TableCell>
                              <TableCell className="hidden md:table-cell">
                                <Badge
                                  variant={
                                    document.Status === "approved"
                                      ? "success"
                                      : document.Status === "rejected"
                                      ? "destructive"
                                      : "secondary"
                                  }
                                >
                                  {document.Status === "approved"
                                    ? "Approuvé"
                                    : document.Status === "rejected"
                                    ? "Rejeté"
                                    : "En attente"}
                                </Badge>
                              </TableCell>
                              <TableCell className="text-right">
                                <div className="flex justify-end gap-2">
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => handleViewDocument(document)}
                                  >
                                    <Eye className="h-4 w-4" />
                                  </Button>
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => handleDeleteClick(document)}
                                  >
                                    <Trash2 className="h-4 w-4" />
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
                    <FileText className="h-12 w-12 text-muted-foreground mb-4" />
                    <h3 className="text-lg font-medium">
                      Aucun document dans cette catégorie
                    </h3>
                    <p className="text-muted-foreground mt-1 mb-4">
                      Vous n'avez pas encore téléversé de documents dans cette
                      catégorie.
                    </p>
                    <Button onClick={() => setUploadDialogOpen(true)}>
                      <Upload className="mr-2 h-4 w-4" />
                      Téléverser un document
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>

      {selectedDocument && (
        <DocumentDetailDialog
          document={selectedDocument}
          open={isDetailOpen}
          onOpenChange={setIsDetailOpen}
        />
      )}

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Êtes-vous sûr ?</AlertDialogTitle>
            <AlertDialogDescription>
              Cette action ne peut pas être annulée. Le document sera
              définitivement supprimé.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Annuler</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground"
            >
              {isDeleting ? "Suppression..." : "Supprimer"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
