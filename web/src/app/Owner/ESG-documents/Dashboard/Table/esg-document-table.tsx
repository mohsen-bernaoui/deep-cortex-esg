import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setSelectedDocument } from "@/Redux/Company/Documents/ESG Document Slice";
import { useDeleteEsgSubDocument, useUpdateEsgSubDocument } from "@/Hooks/Service/Owner/Use-ESG-Document";
import type { EsgSubDocument } from "@/Types/Company/Documents/E S G/Esg Sub Document";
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
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Eye, Trash2, Pencil, FileText, Leaf, Users, Building } from "lucide-react";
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
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { RootState } from "@/Redux/Store";

interface EsgDocumentTableProps {
  documents: EsgSubDocument[];
  onViewDocument: (document: EsgSubDocument) => void;
}

export default function EsgDocumentTable({
  documents,
  onViewDocument,
}: EsgDocumentTableProps) {
  const dispatch = useDispatch();
  const { mutate: deleteDocument, isLoading: isDeleting } = useDeleteEsgSubDocument();
  const { mutate: updateDocument, isLoading: isUpdating } = useUpdateEsgSubDocument();
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const selectedDocument = useSelector(
    (state: RootState) => state.ESGDocument.selectedDocument
  );

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Environnement":
        return <Leaf className="h-4 w-4 text-emerald-500" />;
      case "Social":
        return <Users className="h-4 w-4 text-blue-500" />;
      case "Gouvernance":
        return <Building className="h-4 w-4 text-purple-500" />;
      default:
        return <FileText className="h-4 w-4" />;
    }
  };

  const handleDeleteClick = (document: EsgSubDocument) => {
    dispatch(setSelectedDocument(document));
    setDeleteDialogOpen(true);
  };

  const handleEditClick = (document: EsgSubDocument) => {
    dispatch(setSelectedDocument(document));
    setEditTitle(document.Title);
    setEditDescription(document.DocumentDescription || "");
    setEditDialogOpen(true);
  };

  const handleDelete = () => {
    if (!selectedDocument) return;

    deleteDocument(
      {
        documentId: selectedDocument._id,
        companyId: selectedDocument.CompanyId,
        category: selectedDocument.category,
        subCategory: selectedDocument.subCategory,
      },
      {
        onSuccess: () => {
          setDeleteDialogOpen(false);
          dispatch(setSelectedDocument(null));
        },
      }
    );
  };

  const handleUpdate = () => {
    if (!selectedDocument) return;

    updateDocument(
      {
        documentId: selectedDocument._id,
        companyId: selectedDocument.CompanyId,
        category: selectedDocument.category,
        subCategory: selectedDocument.subCategory,
        updates: { Title: editTitle, DocumentDescription: editDescription },
      },
      {
        onSuccess: () => {
          setEditDialogOpen(false);
          dispatch(setSelectedDocument(null));
        },
      }
    );
  };

  return (
    <>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Titre</TableHead>
              <TableHead className="hidden md:table-cell">Catégorie</TableHead>
              <TableHead className="hidden md:table-cell">
                Sous-catégorie
              </TableHead>
              <TableHead className="hidden md:table-cell">Période</TableHead>
              <TableHead className="hidden md:table-cell">Statut</TableHead>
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
                      onClick={() => onViewDocument(document)}
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleEditClick(document)}
                    >
                      <Pencil className="h-4 w-4" />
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

      <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Modifier le document ESG</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="edit-title">Titre</Label>
              <Input
                id="edit-title"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-description">Description</Label>
              <Textarea
                id="edit-description"
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                rows={3}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditDialogOpen(false)}>
              Annuler
            </Button>
            <Button onClick={handleUpdate} disabled={isUpdating || !editTitle}>
              {isUpdating ? "Enregistrement..." : "Enregistrer"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
