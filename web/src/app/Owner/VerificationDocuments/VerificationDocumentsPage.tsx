import type React from "react";

import { useState } from "react";
import { useCompanySelection } from "@/Hooks/Utility/use-Company-Selection";

import type { VerificationDocument } from "@/Types/Company/Documents/Verification Document";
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
import { Eye, Trash2, Upload, FileText } from "lucide-react";
import { formatBytes, formatDate } from "@/lib/utils";
import DocumentDetailDialog from "./Dialog/document-detail-dialog";
import VerificationDocumentSkeleton from "./Skeleton/VerificationDocumentSkeleton";
import {
  useDeleteVerificationDocument,
  useUploadVerificationDocument,
  useVerificationDocuments,
} from "@/Hooks/Service/Owner/Use-Verifiaction-Documents";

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
  const {
    data: documents,
    isLoading: isDocumentsLoading,
    refetch,
  } = useVerificationDocuments(selectedCompanyId);
  const { mutate: uploadDocument, isLoading: isUploading } =
    useUploadVerificationDocument();
  const { mutate: deleteDocument, isLoading: isDeleting } =
    useDeleteVerificationDocument();

  const [selectedDocument, setSelectedDocument] =
    useState<VerificationDocument | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    category: "" as (typeof documentCategories)[number],
    description: "",
    file: null as File | null,
  });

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
      category: value as (typeof documentCategories)[number],
    });
  };

  const handleUpload = () => {
    if (
      !formData.file ||
      !formData.title ||
      !formData.category ||
      !selectedCompanyId ||
      !userId
    ) {
      return;
    }

    const documentData = new FormData();
    documentData.append("file", formData.file);
    documentData.append("title", formData.title);
    documentData.append("category", formData.category);
    documentData.append("companyId", selectedCompanyId);
    documentData.append("uploadedBy", userId);

    if (formData.description) {
      documentData.append("documentDescription", formData.description);
    }

    uploadDocument(documentData, {
      onSuccess: () => {
        setUploadDialogOpen(false);
        setFormData({
          title: "",
          category: "" as (typeof documentCategories)[number],
          description: "",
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

  const handleViewDocument = (document: VerificationDocument) => {
    setSelectedDocument(document);
    setIsDetailOpen(true);
  };

  const handleDeleteClick = (document: VerificationDocument) => {
    setSelectedDocument(document);
    setDeleteDialogOpen(true);
  };

  const isLoading = isCompanyLoading || isDocumentsLoading;

  if (isCompanyLoading) {
    return <VerificationDocumentSkeleton />;
  }

  return (
    <div className="container mx-auto py-8 px-4 md:px-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Documents de Vérification
          </h1>
          <p className="text-muted-foreground mt-1">
            Gérez les documents de vérification de votre entreprise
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
              <DialogTitle>Téléverser un nouveau document</DialogTitle>
              <DialogDescription>
                Ajoutez un document de vérification pour votre entreprise.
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
                <Label htmlFor="category">Catégorie</Label>
                <Select
                  value={formData.category}
                  onValueChange={handleCategoryChange}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionnez une catégorie" />
                  </SelectTrigger>
                  <SelectContent>
                    {documentCategories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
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
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileChange}
                />
                <p className="text-sm text-muted-foreground">
                  Formats acceptés: PDF, Word (.doc, .docx)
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

        <TabsContent value="all">
          <Card>
            <CardHeader>
              <CardTitle>Tous les documents de vérification</CardTitle>
              <CardDescription>
                Liste complète des documents téléversés pour votre entreprise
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
                          Date
                        </TableHead>
                        <TableHead className="hidden md:table-cell">
                          Taille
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
                              <FileText className="h-4 w-4 mr-2 text-muted-foreground" />
                              <span className="truncate max-w-[200px]">
                                {document.Title}
                              </span>
                            </div>
                          </TableCell>
                          <TableCell className="hidden md:table-cell">
                            <Badge variant="outline">
                              {document.Category.split(" & ")[0]}
                            </Badge>
                          </TableCell>
                          <TableCell className="hidden md:table-cell">
                            {formatDate(document.createdAt)}
                          </TableCell>
                          <TableCell className="hidden md:table-cell">
                            {formatBytes(document.Size)}
                          </TableCell>
                          <TableCell className="hidden md:table-cell">
                            <Badge
                              variant={
                                document.Validated ? "success" : "secondary"
                              }
                            >
                              {document.Validated ? "Validé" : "En attente"}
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
                    Vous n'avez pas encore téléversé de documents de
                    vérification.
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

        {documentCategories.map((category) => (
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
                  documents.filter((doc) => doc.Category === category).length >
                    0 ? (
                  <div className="rounded-md border">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Titre</TableHead>
                          <TableHead className="hidden md:table-cell">
                            Date
                          </TableHead>
                          <TableHead className="hidden md:table-cell">
                            Taille
                          </TableHead>
                          <TableHead className="hidden md:table-cell">
                            Statut
                          </TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {documents
                          .filter((doc) => doc.Category === category)
                          .map((document) => (
                            <TableRow key={document._id}>
                              <TableCell className="font-medium">
                                <div className="flex items-center">
                                  <FileText className="h-4 w-4 mr-2 text-muted-foreground" />
                                  <span className="truncate max-w-[200px]">
                                    {document.Title}
                                  </span>
                                </div>
                              </TableCell>
                              <TableCell className="hidden md:table-cell">
                                {formatDate(document.createdAt)}
                              </TableCell>
                              <TableCell className="hidden md:table-cell">
                                {formatBytes(document.Size)}
                              </TableCell>
                              <TableCell className="hidden md:table-cell">
                                <Badge
                                  variant={
                                    document.Validated ? "success" : "secondary"
                                  }
                                >
                                  {document.Validated ? "Validé" : "En attente"}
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
