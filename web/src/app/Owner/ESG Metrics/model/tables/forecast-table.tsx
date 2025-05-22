import type React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

interface ForecastTableProps {
  data: any;
}

export const ForecastTable: React.FC<ForecastTableProps> = ({ data }) => {
  if (!data || !data.forecasts || !data.models) {
    return null;
  }

  // Préparer les données de prévision par modèle
  const forecastData = data.forecasts.dates.map(
    (date: string, index: number) => {
      const year = new Date(date).getFullYear();
      const ensemble = data.forecasts.values[index];

      // Récupérer les prévisions de chaque modèle
      const modelForecasts: Record<string, number> = {};
      Object.entries(data.models).forEach(
        ([modelKey, modelValue]: [string, any]) => {
          if (
            modelValue.future_predictions &&
            modelValue.future_predictions[index] !== undefined
          ) {
            modelForecasts[modelKey] = modelValue.future_predictions[index];
          }
        }
      );

      // Calculer la variation par rapport à l'année précédente
      let change = "0.00%";
      if (index > 0) {
        const previousValue = data.forecasts.values[index - 1];
        const changeValue = ((ensemble - previousValue) / previousValue) * 100;
        change = `${changeValue > 0 ? "+" : ""}${changeValue.toFixed(2)}%`;
      }

      return {
        year,
        ...modelForecasts,
        ensemble,
        change,
      };
    }
  );

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle>Prévisions Détaillées</CardTitle>
        <CardDescription>
          Projection sur {data.configuration.forecast_steps} ans (
          {forecastData[0]?.year}-{forecastData[forecastData.length - 1]?.year})
          par modèle
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Année</TableHead>
              {Object.keys(data.models).map((modelKey) => (
                <TableHead key={modelKey}>{modelKey}</TableHead>
              ))}
              <TableHead>Ensemble</TableHead>
              <TableHead>Variation</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {forecastData.map((item) => (
              <TableRow key={item.year}>
                <TableCell className="font-medium">{item.year}</TableCell>
                {Object.keys(data.models).map((modelKey) => (
                  <TableCell key={modelKey}>
                    {item[modelKey]?.toFixed(2)}
                  </TableCell>
                ))}
                <TableCell className="font-medium">
                  {item.ensemble.toFixed(2)}
                </TableCell>
                <TableCell>
                  {item.change.startsWith("+") ? (
                    <Badge className="bg-green-100 text-green-800 hover:bg-green-100 dark:bg-green-900 dark:text-green-100">
                      {item.change}
                    </Badge>
                  ) : item.change.startsWith("-") ? (
                    <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-100 dark:bg-amber-900 dark:text-amber-100">
                      {item.change}
                    </Badge>
                  ) : (
                    <Badge className="bg-gray-100 text-gray-800 hover:bg-gray-100 dark:bg-gray-900 dark:text-gray-100">
                      {item.change}
                    </Badge>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        <div className="mt-4 text-sm text-muted-foreground">
          <p>
            La tendance générale indique une{" "}
            {data.forecasts.values[0] <
            data.forecasts.values[data.forecasts.values.length - 1]
              ? "hausse"
              : "baisse"}{" "}
            de {data.configuration.target_column} sur la période{" "}
            {forecastData[0]?.year}-
            {forecastData[forecastData.length - 1]?.year}.
          </p>
          <p className="mt-2">
            <span className="font-medium">Intervalle de confiance:</span> Les
            prévisions incluent une marge d'erreur estimée à ±
            {(data.performance_metrics.RMSE / 2).toFixed(2)}.
          </p>
        </div>
      </CardContent>
    </Card>
  );
};
