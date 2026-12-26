import type React from "react";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { ModelComparisonChart } from "../charts/model-comparison";
import { ModelWeightsChart } from "../charts/model-weights";
import { ModelDetailsTable } from "../tables/model-details-table";

interface ModelsTabProps {
  modelData: any;
  onAddToReport: (componentId: string, title: string) => void;
}

const ModelsTab: React.FC<ModelsTabProps> = ({ modelData, onAddToReport }) => {
  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="relative">
          <ModelComparisonChart data={modelData} />
          <Button
            size="sm"
            variant="ghost"
            className="absolute top-4 right-4"
            onClick={() =>
              onAddToReport("model-comparison", "Comparaison des Modèles")
            }
          >
            <PlusCircle className="h-4 w-4 mr-1" />
            Ajouter au rapport
          </Button>
        </div>
        <div className="relative">
          <ModelWeightsChart data={modelData} height={400} />
          <Button
            size="sm"
            variant="ghost"
            className="absolute top-4 right-4"
            onClick={() =>
              onAddToReport(
                "model-weights-detailed",
                "Poids des Modèles Détaillés"
              )
            }
          >
            <PlusCircle className="h-4 w-4 mr-1" />
            Ajouter au rapport
          </Button>
        </div>
      </div>

      <div className="relative">
        <ModelDetailsTable data={modelData} />
        <Button
          size="sm"
          variant="ghost"
          className="absolute top-4 right-4"
          onClick={() => onAddToReport("model-details", "Détails des Modèles")}
        >
          <PlusCircle className="h-4 w-4 mr-1" />
          Ajouter au rapport
        </Button>
      </div>
    </>
  );
};

export default ModelsTab;
