import type React from "react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import EnvironmentPerformanceMetrics from "../Components/environment-performance-metrics";

interface PerformanceTabProps {
  environments: any[];
  onAddToReport: (componentId: string, title: string) => void;
}

const PerformanceTab: React.FC<PerformanceTabProps> = ({
  environments,
  onAddToReport,
}) => {
  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <div>
            <CardTitle>Performance des modèles</CardTitle>
            <CardDescription>
              Métriques de performance des modèles environnementaux
            </CardDescription>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() =>
              onAddToReport(
                "environment-performance-metrics",
                "Performance des modèles environnementaux"
              )
            }
          >
            Ajouter au rapport
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <EnvironmentPerformanceMetrics environmentData={environments} />
        </div>
      </CardContent>
    </Card>
  );
};

export default PerformanceTab;
