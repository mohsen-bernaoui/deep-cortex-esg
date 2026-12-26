import type React from "react";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { ForecastChart } from "../charts/forecast-chart";
import { ModelComparisonChart } from "../charts/model-comparison";
import { ForecastTable } from "../tables/forecast-table";

interface ForecastsTabProps {
  modelData: any;
  onAddToReport: (componentId: string, title: string) => void;
}

const ForecastsTab: React.FC<ForecastsTabProps> = ({
  modelData,
  onAddToReport,
}) => {
  return (
    <>
      <div className="grid grid-cols-1 gap-4">
        <div className="relative">
          <ForecastChart data={modelData} height={500} />
          <Button
            size="sm"
            variant="ghost"
            className="absolute top-4 right-4"
            onClick={() =>
              onAddToReport("forecast-chart-large", "Prévisions Détaillées")
            }
          >
            <PlusCircle className="h-4 w-4 mr-1" />
            Ajouter au rapport
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="relative">
          <ModelComparisonChart data={modelData} showForecast={true} />
          <Button
            size="sm"
            variant="ghost"
            className="absolute top-4 right-4"
            onClick={() =>
              onAddToReport(
                "model-forecast-comparison",
                "Prévisions par Modèle"
              )
            }
          >
            <PlusCircle className="h-4 w-4 mr-1" />
            Ajouter au rapport
          </Button>
        </div>
        <div className="relative">
          <ForecastTable data={modelData} />
          <Button
            size="sm"
            variant="ghost"
            className="absolute top-4 right-4"
            onClick={() =>
              onAddToReport("forecast-table", "Tableau des Prévisions")
            }
          >
            <PlusCircle className="h-4 w-4 mr-1" />
            Ajouter au rapport
          </Button>
        </div>
      </div>
    </>
  );
};

export default ForecastsTab;
