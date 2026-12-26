import type React from "react";
import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
  ZAxis,
} from "recharts";

interface PredictionAccuracyChartProps {
  data: any;
  height?: number;
}

export const PredictionAccuracyChart: React.FC<
  PredictionAccuracyChartProps
> = ({ data, height = 400 }) => {
  const [mounted, setMounted] = useState(false);
  const [chartType, setChartType] = useState("scatter");

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || !data || !data.test_data) {
    return null;
  }

  // Préparer les données de test avec erreurs
  const testData = data.test_data.actual.dates.map(
    (date: string, index: number) => {
      const actual = data.test_data.actual.values[index];
      const predicted = data.test_data.predicted.values[index];
      const error = predicted - actual;
      return {
        year: new Date(date).getFullYear().toString(),
        actual,
        predicted,
        error,
      };
    }
  );

  // Calcul des statistiques d'erreur
  const mae =
    testData.reduce((sum, item) => sum + Math.abs(item.error), 0) /
    testData.length;
  const mse =
    testData.reduce((sum, item) => sum + Math.pow(item.error, 2), 0) /
    testData.length;
  const rmse = Math.sqrt(mse);

  // Détermination des limites du graphique
  const minValue =
    Math.min(...testData.map((item) => Math.min(item.actual, item.predicted))) -
    5;
  const maxValue =
    Math.max(...testData.map((item) => Math.max(item.actual, item.predicted))) +
    5;

  return (
    <Card className="h-full">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div className="space-y-1">
          <CardTitle>Précision des Prédictions</CardTitle>
          <CardDescription>
            Comparaison des valeurs réelles et prédites ({testData[0]?.year}-
            {testData[testData.length - 1]?.year})
          </CardDescription>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setChartType("scatter")}
            className={`px-2 py-1 text-xs rounded ${
              chartType === "scatter"
                ? "bg-primary text-primary-foreground"
                : "bg-secondary"
            }`}
          >
            Dispersion
          </button>
          <button
            onClick={() => setChartType("error")}
            className={`px-2 py-1 text-xs rounded ${
              chartType === "error"
                ? "bg-primary text-primary-foreground"
                : "bg-secondary"
            }`}
          >
            Erreur
          </button>
        </div>
      </CardHeader>
      <CardContent>
        <div style={{ height: `${height}px` }}>
          <ResponsiveContainer width="100%" height="100%">
            {chartType === "scatter" ? (
              <ScatterChart
                margin={{ top: 20, right: 20, bottom: 20, left: 20 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#d1d5db" />
                <XAxis
                  type="number"
                  dataKey="actual"
                  name="Valeur Réelle"
                  domain={[minValue, maxValue]}
                  label={{
                    value: "Valeur Réelle",
                    position: "bottom",
                    offset: 0,
                  }}
                  tick={{ fill: "#6b7280" }}
                />
                <YAxis
                  type="number"
                  dataKey="predicted"
                  name="Valeur Prédite"
                  domain={[minValue, maxValue]}
                  label={{
                    value: "Valeur Prédite",
                    angle: -90,
                    position: "left",
                  }}
                  tick={{ fill: "#6b7280" }}
                />
                <ZAxis dataKey="year" name="Année" />
                <Tooltip
                  cursor={{ strokeDasharray: "3 3" }}
                  formatter={(value, name, props) => {
                    // Only format numeric values
                    if (typeof value === "number") {
                      return [`${value.toFixed(2)}`, name];
                    }
                    return [value, name];
                  }}
                  contentStyle={{
                    backgroundColor: "rgba(255, 255, 255, 0.9)",
                    borderRadius: "6px",
                    boxShadow:
                      "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
                    border: "none",
                  }}
                />
                <Legend />
                <ReferenceLine
                  x={minValue}
                  y={minValue}
                  stroke="red"
                  strokeDasharray="3 3"
                />
                <Scatter
                  name="Prédictions"
                  data={testData}
                  fill="#8884d8"
                  shape="circle"
                  line={{ stroke: "#8884d8", strokeWidth: 1 }}
                />
              </ScatterChart>
            ) : (
              <ScatterChart
                margin={{ top: 20, right: 20, bottom: 20, left: 20 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#d1d5db" />
                <XAxis
                  type="category"
                  dataKey="year"
                  name="Année"
                  tick={{ fill: "#6b7280" }}
                />
                <YAxis
                  type="number"
                  dataKey="error"
                  name="Erreur"
                  domain={[
                    Math.min(
                      -5,
                      Math.floor(
                        Math.min(...testData.map((item) => item.error))
                      )
                    ),
                    Math.max(
                      5,
                      Math.ceil(Math.max(...testData.map((item) => item.error)))
                    ),
                  ]}
                  label={{ value: "Erreur", angle: -90, position: "left" }}
                  tick={{ fill: "#6b7280" }}
                />
                <Tooltip
                  cursor={{ strokeDasharray: "3 3" }}
                  formatter={(value) => [`${value.toFixed(2)}`, ""]}
                  contentStyle={{
                    backgroundColor: "rgba(255, 255, 255, 0.9)",
                    borderRadius: "6px",
                    boxShadow:
                      "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
                    border: "none",
                  }}
                />
                <Legend />
                <ReferenceLine y={0} stroke="#666" strokeDasharray="3 3" />
                <Scatter
                  name="Erreur de prédiction"
                  data={testData}
                  fill="#ff0000"
                  shape="circle"
                  line={{ stroke: "#ff0000", strokeWidth: 1 }}
                />
              </ScatterChart>
            )}
          </ResponsiveContainer>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-4 text-center">
          <div className="bg-blue-50 dark:bg-blue-900/20 p-2 rounded-md">
            <p className="text-xs text-muted-foreground">MAE</p>
            <p className="text-lg font-bold">{mae.toFixed(2)}</p>
          </div>
          <div className="bg-green-50 dark:bg-green-900/20 p-2 rounded-md">
            <p className="text-xs text-muted-foreground">MSE</p>
            <p className="text-lg font-bold">{mse.toFixed(2)}</p>
          </div>
          <div className="bg-amber-50 dark:bg-amber-900/20 p-2 rounded-md">
            <p className="text-xs text-muted-foreground">RMSE</p>
            <p className="text-lg font-bold">{rmse.toFixed(2)}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
