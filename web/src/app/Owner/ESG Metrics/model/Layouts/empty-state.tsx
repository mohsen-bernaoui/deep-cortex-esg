import type React from "react";
import { Button } from "@/components/ui/button";
import { RefreshCw } from "lucide-react";

interface EmptyStateProps {
  onRefresh: () => void;
}

const EmptyState: React.FC<EmptyStateProps> = ({ onRefresh }) => {
  return (
    <div className="flex flex-col items-center justify-center h-96 space-y-4">
      <p className="text-lg text-muted-foreground">
        Aucune donnée disponible pour ce modèle
      </p>
      <Button
        onClick={onRefresh}
        variant="outline"
        className="flex items-center"
      >
        <RefreshCw className="mr-2 h-4 w-4" />
        Actualiser
      </Button>
    </div>
  );
};

export default EmptyState;
