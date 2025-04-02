import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { AlertTriangle } from "lucide-react";

interface DeleteConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  employeeName: string;
}

export default function DeleteConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
  employeeName,
}: DeleteConfirmationModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[450px] rounded-lg shadow-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-destructive font-semibold text-lg">
            <AlertTriangle className="h-6 w-6" />
            Confirmer la suppression
          </DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground mt-2">
            <p>
              Êtes-vous sûr de vouloir supprimer l'employé{" "}
              <strong className="text-primary">{employeeName}</strong> ?
            </p>
            <p className="mt-2">
              Cette action est irréversible et entraînera la suppression
              définitive des données associées.
            </p>
          </DialogDescription>
        </DialogHeader>

        <DialogFooter className="flex gap-3 sm:justify-end mt-4">
          <Button
            variant="outline"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium"
          >
            Annuler
          </Button>
          <Button
            variant="destructive"
            onClick={onConfirm}
            className="px-4 py-2 text-sm font-medium"
          >
            Supprimer
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
