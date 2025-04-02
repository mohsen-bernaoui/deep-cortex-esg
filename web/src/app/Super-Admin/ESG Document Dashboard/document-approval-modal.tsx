import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import {
  Calendar,
  FileText,
  FileSpreadsheet,
  FileCode,
  File,
  Building,
  User,
} from "lucide-react";
import { formatFileSize } from "@/lib/utils";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { useUpdateEsgDocumentStatus } from "@/hooks/Service/ESG-Document/Use-ESG-Document";

interface DocumentApprovalModalProps {
  isOpen: boolean;
  onClose: () => void;
  document: any;
  userId: string;
}

export function DocumentApprovalModal({
  isOpen,
  onClose,
  document,
  userId,
}: DocumentApprovalModalProps) {
  const [status, setStatus] = useState(document?.status || "pending");
  const [comments, setComments] = useState(document?.comments || "");
  const updateMutation = useUpdateEsgDocumentStatus();

  if (!document) return null;

  const getDocumentTypeIcon = (type: string) => {
    switch (type) {
      case "PDF":
        return <FileText className="h-5 w-5 text-red-500" />;
      case "Word":
        return <FileText className="h-5 w-5 text-blue-500" />;
      case "Excel":
        return <FileSpreadsheet className="h-5 w-5 text-green-500" />;
      case "CSV":
        return <FileCode className="h-5 w-5 text-emerald-500" />;
      default:
        return <File className="h-5 w-5" />;
    }
  };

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

  const handleUpdateStatus = async () => {
    try {
      await updateMutation.mutateAsync({
        documentId: document.id,
        userId,
        status,
        comments,
      });
      onClose();
    } catch (error) {
      console.error("Error updating document status:", error);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[550px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {getDocumentTypeIcon(document.type)}
            Révision du document
          </DialogTitle>
          <DialogDescription>
            Examinez et mettez à jour le statut de ce document.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 py-4">
          <div className="flex flex-col gap-1">
            <h3 className="text-sm font-medium text-muted-foreground">
              Document
            </h3>
            <p className="text-base font-medium">{document.title}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <h3 className="text-sm font-medium text-muted-foreground">
                Type
              </h3>
              <div className="flex items-center gap-2">
                {getDocumentTypeIcon(document.type)}
                <span>{document.type}</span>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <h3 className="text-sm font-medium text-muted-foreground">
                Taille
              </h3>
              <span>{formatFileSize(document.size)}</span>
            </div>

            <div className="flex flex-col gap-1">
              <h3 className="text-sm font-medium text-muted-foreground">
                Date de soumission
              </h3>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span>
                  {document.uploadedDate
                    ? format(new Date(document.uploadedDate), "d MMMM yyyy", {
                        locale: fr,
                      })
                    : "N/A"}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <h3 className="text-sm font-medium text-muted-foreground">
                Soumis par
              </h3>
              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-muted-foreground" />
                <span>{document.uploadedBy || "Utilisateur"}</span>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <h3 className="text-sm font-medium text-muted-foreground">
                Entreprise
              </h3>
              <div className="flex items-center gap-2">
                <Building className="h-4 w-4 text-muted-foreground" />
                <span>{document.companyName || "N/A"}</span>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <h3 className="text-sm font-medium text-muted-foreground">
                Statut actuel
              </h3>
              {getStatusBadge(document.status)}
            </div>
          </div>

          <div className="space-y-2 pt-2">
            <Label htmlFor="status">Mettre à jour le statut</Label>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger id="status">
                <SelectValue placeholder="Sélectionner un statut" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pending">En attente</SelectItem>
                <SelectItem value="approved">Approuver</SelectItem>
                <SelectItem value="rejected">Rejeter</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="comments">Commentaires</Label>
            <Textarea
              id="comments"
              placeholder="Ajoutez des commentaires sur ce document..."
              value={comments}
              onChange={(e) => setComments(e.target.value)}
              className="resize-none"
              rows={4}
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Annuler
          </Button>
          <Button
            onClick={handleUpdateStatus}
            disabled={updateMutation.isLoading}
            variant={
              status === "approved"
                ? "default"
                : status === "rejected"
                ? "destructive"
                : "outline"
            }
          >
            {updateMutation.isLoading ? "Mise à jour..." : "Confirmer"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
