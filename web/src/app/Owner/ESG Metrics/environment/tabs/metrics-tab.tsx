import type React from "react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import EnvironmentMetricsTable from "../Components/environment-metrics-table";

interface MetricsTabProps {
  environments: any[];
  onAddToReport: (componentId: string, title: string) => void;
}

const MetricsTab: React.FC<MetricsTabProps> = ({
  environments,
  onAddToReport,
}) => {
  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <div>
            <CardTitle>Métriques environnementales</CardTitle>
            <CardDescription>
              Liste des métriques environnementales suivies
            </CardDescription>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() =>
              onAddToReport(
                "environment-metrics-table",
                "Métriques environnementales"
              )
            }
          >
            Ajouter au rapport
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <EnvironmentMetricsTable environmentData={environments} />
      </CardContent>
    </Card>
  );
};

export default MetricsTab;
