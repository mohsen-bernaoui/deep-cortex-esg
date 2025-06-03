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
import SocialPerformanceMetrics from "../Components/social-performance-metrics";

interface PerformanceTabProps {
  socials: any[];
  onAddToReport: (componentId: string, title: string) => void;
}

const PerformanceTab: React.FC<PerformanceTabProps> = ({
  socials,
  onAddToReport,
}) => {
  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <div>
            <CardTitle>Performance des modèles</CardTitle>
            <CardDescription>
              Métriques de performance des modèles sociaux
            </CardDescription>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() =>
              onAddToReport(
                "social-performance-metrics",
                "Performance des modèles sociaux"
              )
            }
          >
            Ajouter au rapport
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <SocialPerformanceMetrics socialData={socials} />
        </div>
      </CardContent>
    </Card>
  );
};

export default PerformanceTab;
