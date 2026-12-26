
import { useState } from "react";
import { Eye, Trash2, FileText, FileArchive, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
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
import { Skeleton } from "@/components/ui/skeleton";
import { formatBytes, formatDate } from "@/lib/utils";
import { useDeleteVerificationDocument } from "@/Hooks/Service/Owner/Use-Verifiaction-Documents";
import type { VerificationDocument } from "@/Types/Company/Documents/Verification Document";

interface DocumentsTableProps {
  documents: VerificationDocument[];
  onViewDocument: (document: VerificationDocument) => void;
  refetch: () => void;
  companyId: string | null;
}

export default function DocumentsTable({
  documents,
  onViewDocument,
  refetch,
  companyId,
}: DocumentsTableProps) {
  const { mutate: deleteDocument, isLoading: isDeleting } =
    useDeleteVerificationDocument();
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [documentToDelete, setDocumentToDelete] =
    useState<VerificationDocument | null>(null);

  const handleDeleteClick = (document: VerificationDocument) => {
    setDocumentToDelete(document);
    setDeleteDialogOpen(true);
  };

  const handleDelete = () => {
    if (!documentToDelete || !companyId) return;

    deleteDocument(
      {
        documentId: documentToDelete._id,
        companyId,
      },
      {
        onSuccess: () => {
          setDeleteDialogOpen(false);
          setDocumentToDelete(null);
          refetch();
        },
      }
    );
  };

  const getDocumentIcon = (type: string) => {
    switch (type) {
      case "PDF":
        return <FileText className="h-4 w-4 mr-2 text-red-500" />;
      case "Word":
        return <FileText className="h-4 w-4 mr-2 text-blue-500" />;
      default:
        return <FileArchive className="h-4 w-4 mr-2 text-muted-foreground" />;
    }
  };

  if (documents === null) {
    return (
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
    );
  }

  if (documents.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <FileText className="h-12 w-12 text-muted-foreground mb-4" />
        <h3 className="text-lg font-medium">Aucun document</h3>
        <p className="text-muted-foreground mt-1 mb-4">
          Aucun document ne correspond à vos critères de recherche.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Titre</TableHead>
              <TableHead className="hidden md:table-cell">Catégorie</TableHead>
              <TableHead className="hidden md:table-cell">Date</TableHead>
              <TableHead className="hidden md:table-cell">Taille</TableHead>
              <TableHead className="hidden md:table-cell">Statut</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {documents.map((document) => (
              <TableRow key={document._id}>
                <TableCell className="font-medium">
                  <div className="flex items-center">
                    {getDocumentIcon(document.Type)}
                    <span className="truncate max-w-[200px]">
                      {document.Title}
                    </span>
                  </div>
                </TableCell>
                <TableCell className="hidden md:table-cell">
                  <Badge variant="outline" className="whitespace-nowrap">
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
                    variant={document.Validated ? "success" : "secondary"}
                    className="whitespace-nowrap"
                  >
                    {document.Validated ? "Validé" : "En attente"}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onViewDocument(document)}
                      title="Voir le document"
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDeleteClick(document)}
                      title="Supprimer le document"
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent className="sm:max-w-[600px]">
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
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {isDeleting ? (
                <span className="flex items-center">
                  <AlertCircle className="mr-2 h-4 w-4" />
                  Suppression...
                </span>
              ) : (
                <span className="flex items-center">
                  <Trash2 className="mr-2 h-4 w-4" />
                  Supprimer
                </span>
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
