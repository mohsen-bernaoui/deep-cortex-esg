import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, XCircle, Clock, AlertTriangle } from "lucide-react";
import { Card } from "@/components/ui/card";

interface RequestStatusProps {
  status: string;
  date: Date;
  motivation: string;
  onCancel: () => void;
  isCancelling: boolean;
}

export default function RequestStatus({
  status,
  date,
  motivation,
  onCancel,
  isCancelling,
}: RequestStatusProps) {
  const getStatusDetails = () => {
    switch (status) {
      case "approved":
        return {
          icon: <CheckCircle className="h-5 w-5 text-green-500" />,
          badge: (
            <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
              Approuvée
            </Badge>
          ),
          message: "Votre demande a été approuvée!",
          color:
            "border-green-200 bg-green-50 dark:bg-green-900/20 dark:border-green-900/30",
        };
      case "rejected":
        return {
          icon: <XCircle className="h-5 w-5 text-red-500" />,
          badge: (
            <Badge className="bg-red-100 text-red-800 hover:bg-red-100">
              Rejetée
            </Badge>
          ),
          message: "Votre demande a été rejetée.",
          color:
            "border-red-200 bg-red-50 dark:bg-red-900/20 dark:border-red-900/30",
        };
      default:
        return {
          icon: <Clock className="h-5 w-5 text-amber-500" />,
          badge: (
            <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-100">
              En attente
            </Badge>
          ),
          message: "Votre demande est en cours d'examen.",
          color:
            "border-amber-200 bg-amber-50 dark:bg-amber-900/20 dark:border-amber-900/30",
        };
    }
  };

  const statusDetails = getStatusDetails();

  return (
    <div className="space-y-6">
      <Card
        className={`border ${statusDetails.color} p-4 flex items-center justify-between`}
      >
        <div className="flex items-center gap-3">
          {statusDetails.icon}
          <div>
            <h3 className="font-medium">
              Statut de la demande: {statusDetails.badge}
            </h3>
            <p className="text-sm text-muted-foreground">
              Soumise le {date.toLocaleDateString("fr-FR")}
            </p>
          </div>
        </div>
      </Card>

      <div className="p-5 bg-gray-50 dark:bg-gray-800 rounded-lg border">
        <h4 className="font-medium mb-3 flex items-center gap-2">
          <span className="inline-block w-1 h-4 bg-primary rounded-full"></span>
          Votre motivation:
        </h4>
        <p className="text-muted-foreground whitespace-pre-line">
          {motivation}
        </p>
      </div>

      <div
        className={`p-5 rounded-lg border flex items-start gap-3 ${statusDetails.color}`}
      >
        {status === "pending" ? (
          <Clock className="h-5 w-5 text-amber-500 mt-0.5" />
        ) : status === "approved" ? (
          <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
        ) : (
          <AlertTriangle className="h-5 w-5 text-red-500 mt-0.5" />
        )}
        <div>
          <p className="font-medium">{statusDetails.message}</p>
          <p className="text-sm text-muted-foreground mt-1">
            {status === "pending"
              ? "Un responsable examinera votre demande dans les plus brefs délais."
              : "Si vous avez des questions, veuillez contacter votre responsable."}
          </p>
        </div>
      </div>

      {status === "pending" && (
        <div className="flex justify-end">
          <Button
            variant="destructive"
            onClick={onCancel}
            disabled={isCancelling}
            className="gap-2"
          >
            <XCircle className="h-4 w-4" />
            {isCancelling ? "Annulation..." : "Annuler la demande"}
          </Button>
        </div>
      )}
    </div>
  );
}
