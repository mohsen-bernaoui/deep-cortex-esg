import type React from "react";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { HistoricalTrendsChart } from "../charts/historical-trends";
import { ForecastChart } from "../charts/forecast-chart";
import { ModelWeightsChart } from "../charts/model-weights";
import { PerformanceMetricsChart } from "../charts/performance-metrics";
import { EnergyDistributionChart } from "../charts/energy-distribution";
import { EmissionsChart } from "../charts/emissions-chart";
import { YearlyComparisonChart } from "../charts/yearly-comparison";

interface OverviewTabProps {
  modelData: any;
  category: string;
  onAddToReport: (componentId: string, title: string) => void;
}

const OverviewTab: React.FC<OverviewTabProps> = ({
  modelData,
  category,
  onAddToReport,
}) => {
  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="relative">
          <HistoricalTrendsChart data={modelData} />
          <Button
            size="sm"
            variant="ghost"
            className="absolute top-4 right-4"
            onClick={() =>
              onAddToReport("historical-trends", "Évolution Historique")
            }
          >
            <PlusCircle className="h-4 w-4 mr-1" />
            Ajouter au rapport
          </Button>
        </div>
        <div className="relative">
          <ForecastChart data={modelData} />
          <Button
            size="sm"
            variant="ghost"
            className="absolute top-4 right-4"
            onClick={() => onAddToReport("forecast-chart", "Prévisions")}
          >
            <PlusCircle className="h-4 w-4 mr-1" />
            Ajouter au rapport
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="relative">
          <ModelWeightsChart data={modelData} />
          <Button
            size="sm"
            variant="ghost"
            className="absolute top-4 right-4"
            onClick={() => onAddToReport("model-weights", "Poids des Modèles")}
          >
            <PlusCircle className="h-4 w-4 mr-1" />
            Ajouter au rapport
          </Button>
        </div>
        <div className="relative">
          <PerformanceMetricsChart data={modelData} />
          <Button
            size="sm"
            variant="ghost"
            className="absolute top-4 right-4"
            onClick={() =>
              onAddToReport("performance-metrics", "Métriques de Performance")
            }
          >
            <PlusCircle className="h-4 w-4 mr-1" />
            Ajouter au rapport
          </Button>
        </div>
      </div>

      {category === "environment" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="relative">
            <EnergyDistributionChart data={modelData} />
            <Button
              size="sm"
              variant="ghost"
              className="absolute top-4 right-4"
              onClick={() =>
                onAddToReport("energy-distribution", "Distribution Énergétique")
              }
            >
              <PlusCircle className="h-4 w-4 mr-1" />
              Ajouter au rapport
            </Button>
          </div>
          <div className="relative">
            <EmissionsChart data={modelData} />
            <Button
              size="sm"
              variant="ghost"
              className="absolute top-4 right-4"
              onClick={() => onAddToReport("emissions-chart", "Émissions")}
            >
              <PlusCircle className="h-4 w-4 mr-1" />
              Ajouter au rapport
            </Button>
          </div>
          <div className="relative">
            <YearlyComparisonChart data={modelData} />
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
        </div>
      )}
    </>
  );
};

export default OverviewTab;
