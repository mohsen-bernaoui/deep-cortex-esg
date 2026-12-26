import type { LeaveRequest } from "@/Types/Company/Company Request/Leave Request";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { User, Calendar, FileText, AlertTriangle } from "lucide-react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";

interface LeaveRequestDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  request: LeaveRequest | null;
  actionType: "approve" | "reject" | null;
  onConfirm: () => void;
  isProcessing: boolean;
}

export function LeaveRequestDialog({
  open,
  onOpenChange,
  request,
  actionType,
  onConfirm,
  isProcessing,
}: LeaveRequestDialogProps) {
  if (!request || !actionType) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {actionType === "approve"
              ? "Approuver la demande"
              : "Rejeter la demande"}
          </DialogTitle>
          <DialogDescription>
            {actionType === "approve"
              ? "Êtes-vous sûr de vouloir approuver cette demande de congé ?"
              : "Êtes-vous sûr de vouloir rejeter cette demande de congé ?"}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-2">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground flex items-center">
                <User className="h-4 w-4 mr-2" />
                Employé
              </p>
              <p className="text-sm">{request.UserId}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground flex items-center">
                <Calendar className="h-4 w-4 mr-2" />
                Date de départ
              </p>
              <p className="text-sm">
                {format(new Date(request.LeaveDate), "dd MMMM yyyy", {
                  locale: fr,
                })}
              </p>
            </div>
          </div>

          <div>
            <p className="text-sm font-medium text-muted-foreground flex items-center">
              <FileText className="h-4 w-4 mr-2" />
              Raison
            </p>
            <p className="text-sm">{request.LeaveReason}</p>
          </div>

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
