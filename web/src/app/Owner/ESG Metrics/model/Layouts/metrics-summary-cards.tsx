import type React from "react";
import { Card, CardContent } from "@/components/ui/card";

interface MetricsSummaryCardsProps {
  modelData: any;
}

const MetricsSummaryCards: React.FC<MetricsSummaryCardsProps> = ({
  modelData,
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-muted-foreground">
                Précision du Modèle
              </p>
            </div>
            <div className="flex items-baseline mt-2">
              <p className="text-2xl font-bold">
                {(modelData.performance_metrics.R2 * 100).toFixed(2)}%
              </p>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Coefficient de détermination (R²)
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-muted-foreground">
                Erreur Moyenne
              </p>
            </div>
            <div className="flex items-baseline mt-2">
              <p className="text-2xl font-bold">
                {modelData.performance_metrics.MAE?.toFixed(2)}
              </p>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Erreur absolue moyenne (MAE)
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-muted-foreground">RMSE</p>
            </div>
            <div className="flex items-baseline mt-2">
              <p className="text-2xl font-bold">
                {modelData.performance_metrics.RMSE?.toFixed(2)}
              </p>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Erreur quadratique moyenne
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-muted-foreground">
                Prévision
              </p>
            </div>
            <div className="flex items-baseline mt-2">
              <p className="text-2xl font-bold">
                {modelData.forecasts.values[
                  modelData.forecasts.values.length - 1
                ]?.toFixed(2)}
              </p>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Horizon: {modelData.configuration.forecast_steps} périodes
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default MetricsSummaryCards;
