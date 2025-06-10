import type React from "react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import EnvironmentForecastChart from "../Components/environment-forecast-chart";
import EnvironmentMetricCards from "../Layouts/environment-metric-cards";

interface ForecastsTabProps {
  environments: any[];
  onAddToReport: (componentId: string, title: string) => void;
}

const ForecastsTab: React.FC<ForecastsTabProps> = ({
  environments,
  onAddToReport,
}) => {
  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>Prévisions environnementales</CardTitle>
              <CardDescription>
                Prévisions des métriques environnementales
              </CardDescription>
            </div>

          </div>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <EnvironmentForecastChart environmentData={environments[5]} />
          </div>
        </CardContent>
      </Card>

      <EnvironmentMetricCards environments={environments} />
    </>
  );
};

export default ForecastsTab;
