import type { EsgSubDocument } from "@/Types/Company/Documents/E S G/Esg Sub Document";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  FileText,
  Calendar,
  User,
  FileType,
  Download,
  ExternalLink,
} from "lucide-react";
import { formatBytes, formatDate } from "@/lib/utils";

interface EsgDocumentDetailDialogProps {
  document: EsgSubDocument;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function EsgDocumentDetailDialog({
  document,
  open,
  onOpenChange,
}: EsgDocumentDetailDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Détails du document ESG</DialogTitle>
          <DialogDescription>
            Informations détaillées sur le document ESG
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 py-4">
          <div>
            <h3 className="text-lg font-medium">{document.Title}</h3>
            <Badge
              variant={
                document.Status === "approved"
                  ? "success"
                  : document.Status === "rejected"
                  ? "destructive"
                  : "secondary"
              }
              className="mt-2"
            >
              {document.Status === "approved"
                ? "Approuvé"
                : document.Status === "rejected"
                ? "Rejeté"
                : "En attente"}
            </Badge>
          </div>

          <Separator />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="text-sm font-medium text-muted-foreground mb-2">
                Informations générales
              </h4>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">
                    Catégorie: {document.category}
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">
                    Sous-catégorie: {document.subCategory}
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">
                    Période: {document.Quarter} {document.Year}
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">
                    Date d'ajout: {formatDate(document.createdAt)}
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <User className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">
                    Ajouté par: ID {document.UploadedBy}
                  </span>
                </li>
                {document.ReviewDate && (
                  <li className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">
                      Date de révision: {formatDate(document.ReviewDate)}
                    </span>
                  </li>
                )}
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-medium text-muted-foreground mb-2">
                Détails du fichier
              </h4>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <FileType className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">Type: {document.Type}</span>
                </li>
                <li className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">
                    Taille: {formatBytes(document.Size)}
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">Version: {document.Version}</span>
                </li>
              </ul>
            </div>
          </div>

          {document.DocumentDescription && (
            <>
              <Separator />
              <div>
                <h4 className="text-sm font-medium text-muted-foreground mb-2">
                  Description
                </h4>
                <p className="text-sm">{document.DocumentDescription}</p>
              </div>
            </>
          )}

          {document.Comments && (
            <>
              <Separator />
              <div>
                <h4 className="text-sm font-medium text-muted-foreground mb-2">
                  Commentaires
                </h4>
                <p className="text-sm">{document.Comments}</p>
              </div>
            </>
          )}
        </div>

        <DialogFooter className="flex justify-between">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Fermer
          </Button>
          <div className="flex gap-2">
            <Button variant="outline" asChild>
              <a
                href={document.ResourceUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink className="h-4 w-4 mr-2" />
                Voir
              </a>
            </Button>
            <Button asChild>
              <a href={document.ResourceUrl} download>
                <Download className="h-4 w-4 mr-2" />
                Télécharger
              </a>
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
