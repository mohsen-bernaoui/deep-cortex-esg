import type React from "react";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { FeatureImportanceChart } from "../charts/feature-importance";
import { FeatureCorrelationChart } from "../charts/feature-correlation";

interface FeaturesTabProps {
  modelData: any;
  onAddToReport: (componentId: string, title: string) => void;
}

const FeaturesTab: React.FC<FeaturesTabProps> = ({
  modelData,
  onAddToReport,
}) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <div className="relative">
        <FeatureImportanceChart data={modelData} />
        <Button
          size="sm"
          variant="ghost"
          className="absolute top-4 right-4"
          onClick={() =>
            onAddToReport(
              "feature-importance",
              "Importance des Caractéristiques"
            )
          }
        >
          <PlusCircle className="h-4 w-4 mr-1" />
          Ajouter au rapport
        </Button>
      </div>
      <div className="relative">
        <FeatureCorrelationChart data={modelData} />
        <Button
          size="sm"
          variant="ghost"
          className="absolute top-4 right-4"
          onClick={() =>
            onAddToReport(
              "feature-correlation",
              "Corrélation des Caractéristiques"
            )
          }
        >
          <PlusCircle className="h-4 w-4 mr-1" />
          Ajouter au rapport
        </Button>
      </div>
    </div>
  );
};

export default FeaturesTab;
