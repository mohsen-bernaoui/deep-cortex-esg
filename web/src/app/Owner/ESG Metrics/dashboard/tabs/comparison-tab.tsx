

import type React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import ESGScoreComparison from "../Components/esg-score-comparison";

interface ComparisonTabProps {
  currentMetrics: any;
  onAddToReport: (componentId: string, title: string) => void;
}

const ComparisonTab: React.FC<ComparisonTabProps> = ({
  currentMetrics,
  onAddToReport,
}) => {
  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <div>
            <CardTitle>Comparaison des scores ESG</CardTitle>
            <CardDescription>
              Comparaison des scores ESG avec les moyennes du secteur
            </CardDescription>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() =>
              onAddToReport(
                "esg-score-comparison",
                "Comparaison des scores ESG"
              )
            }
          >
            Ajouter au rapport
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <ESGScoreComparison
            companyScores={{
              environment: currentMetrics.environment_score,
              social: currentMetrics.social_score,
              governance: currentMetrics.governance_score,
              overall: currentMetrics.overall_esg_score,
            }}
            industryAverages={{
              environment: 65,
              social: 60,
              governance: 70,
              overall: 65,
            }}
          />
        </div>
      </CardContent>
    </Card>
  );
};

export default ComparisonTab;
