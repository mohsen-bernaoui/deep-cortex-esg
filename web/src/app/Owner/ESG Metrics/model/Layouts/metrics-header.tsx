import type React from "react";
import { Button } from "@/components/ui/button";
import { RefreshCw } from "lucide-react";

interface MetricsHeaderProps {
  modelData: any;
  category: string;
  categoryColor: string;
  categoryBgColor: string;
  onRefresh: () => void;
}

const MetricsHeader: React.FC<MetricsHeaderProps> = ({
  modelData,
  category,
  categoryColor,
  categoryBgColor,
  onRefresh,
}) => {
  return (
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
      <div>
        <h1 className="text-3xl font-bold tracking-tight flex items-center">
          <span className={categoryColor}>{modelData.target_name}</span>
        </h1>
        <p className="text-muted-foreground mt-1">
          Modèle: {modelData.model_name} | Dernière mise à jour:{" "}
          {new Date(
            modelData.lastUpdated ?? modelData.updatedAt ?? ""
          ).toLocaleDateString("fr-FR")}
        </p>
      </div>
      <div className="flex items-center gap-2">
        <span
          className={`px-3 py-1 rounded-full text-sm font-medium ${categoryBgColor}`}
        >
          {category.charAt(0).toUpperCase() + category.slice(1)}
        </span>
        <Button
          onClick={onRefresh}
          variant="outline"
          size="sm"
          className="flex items-center"
        >
          <RefreshCw className="mr-2 h-4 w-4" />
          Actualiser
        </Button>
      </div>
    </div>
  );
};

export default MetricsHeader;
