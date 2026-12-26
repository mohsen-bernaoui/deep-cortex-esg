import type { PromotionRequest } from "@/Types/Company/Company Request/Promotion Request";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  User,
  Briefcase,
  Calendar,
  AlertTriangle,
  CheckCircle,
} from "lucide-react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";

interface PromotionRequestDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  request: PromotionRequest | null;
  actionType: "approve" | "reject" | null;
  onConfirm: () => void;
  isProcessing: boolean;
}

export function PromotionRequestDialog({
  open,
  onOpenChange,
  request,
  actionType,
  onConfirm,
  isProcessing,
}: PromotionRequestDialogProps) {
  if (!request || !actionType) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {actionType === "approve"
              ? "Approuver la promotion"
              : "Rejeter la promotion"}
          </DialogTitle>
          <DialogDescription>
            {actionType === "approve"
              ? "Êtes-vous sûr de vouloir approuver cette demande de promotion ?"
              : "Êtes-vous sûr de vouloir rejeter cette demande de promotion ?"}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-2">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground flex items-center">
                <User className="h-4 w-4 mr-2" />
                Employé
              </p>
              <p className="text-sm">{request.EmployeeId}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground flex items-center">
                <Calendar className="h-4 w-4 mr-2" />
                Date de demande
              </p>
              <p className="text-sm">
                {format(new Date(request.createdAt), "dd MMMM yyyy", {
                  locale: fr,
                })}
              </p>
            </div>
          </div>

          <div>
            <p className="text-sm font-medium text-muted-foreground flex items-center">
              <Briefcase className="h-4 w-4 mr-2" />
              Motivation
            </p>
            <p className="text-sm">{request.Motivation}</p>
          </div>

          {actionType === "approve" && (
            <div className="flex items-center p-4 bg-green-50 rounded-md">
              <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
              <p className="text-sm text-green-700">
                L'employé sera promu au rang de propriétaire de l'entreprise
                avec des droits d'accès supplémentaires.
              </p>
            </div>
          )}

          {actionType === "reject" && (
            <div className="flex items-center p-4 bg-red-50 rounded-md">
              <AlertTriangle className="h-5 w-5 text-red-500 mr-2" />
              <p className="text-sm text-red-700">
                Le rejet de cette demande est définitif et ne pourra pas être
                modifié ultérieurement.
              </p>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Annuler
          </Button>
          <Button
            onClick={onConfirm}
            disabled={isProcessing}
            variant={actionType === "approve" ? "default" : "destructive"}
          >
            {isProcessing
              ? "Traitement..."
              : actionType === "approve"
              ? "Approuver"
              : "Rejeter"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
