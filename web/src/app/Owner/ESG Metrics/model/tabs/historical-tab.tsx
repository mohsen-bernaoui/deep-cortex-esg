import type React from "react";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { HistoricalTrendsChart } from "../charts/historical-trends";
import { YearlyComparisonChart } from "../charts/yearly-comparison";
import { PredictionAccuracyChart } from "../charts/prediction-accuracy";

interface HistoricalTabProps {
  modelData: any;
  onAddToReport: (componentId: string, title: string) => void;
}

const HistoricalTab: React.FC<HistoricalTabProps> = ({
  modelData,
  onAddToReport,
}) => {
  return (
    <>
      <div className="grid grid-cols-1 gap-4">
        <div className="relative">
          <HistoricalTrendsChart data={modelData} height={500} />
          <Button
            size="sm"
            variant="ghost"
            className="absolute top-4 right-4"
            onClick={() =>
              onAddToReport(
                "historical-trends-large",
                "Évolution Historique Détaillée"
              )
            }
          >
            <PlusCircle className="h-4 w-4 mr-1" />
            Ajouter au rapport
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="relative">
          <YearlyComparisonChart data={modelData} height={400} />
          <Button
            size="sm"
            variant="ghost"
            className="absolute top-4 right-4"
            onClick={() =>
              onAddToReport("yearly-comparison", "Comparaison Annuelle")
            }
          >
            <PlusCircle className="h-4 w-4 mr-1" />
            Ajouter au rapport
          </Button>
        </div>
        <div className="relative">
          <PredictionAccuracyChart data={modelData} height={400} />
          <Button
            size="sm"
            variant="ghost"
            className="absolute top-4 right-4"
            onClick={() =>
              onAddToReport("prediction-accuracy", "Précision des Prédictions")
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

export default HistoricalTab;
