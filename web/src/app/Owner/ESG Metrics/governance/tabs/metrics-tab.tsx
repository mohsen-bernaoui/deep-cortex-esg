"use client";

import type React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import GovernanceMetricsTable from "../Components/governance-metrics-table";

interface MetricsTabProps {
  governances: any[];
  onAddToReport: (componentId: string, title: string) => void;
}

const MetricsTab: React.FC<MetricsTabProps> = ({
  governances,
  onAddToReport,
}) => {
  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <div>
            <CardTitle>Métriques de gouvernance</CardTitle>
            <CardDescription>
              Liste des métriques de gouvernance suivies
            </CardDescription>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() =>
              onAddToReport(
                "governance-metrics-table",
                "Métriques de gouvernance"
              )
            }
          >
            Ajouter au rapport
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <GovernanceMetricsTable governanceData={governances} />
      </CardContent>
    </Card>
  );
};

export default MetricsTab;
