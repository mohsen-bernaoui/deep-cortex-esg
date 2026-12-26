

import type React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import ESGScoreTimeline from "../Components/esg-score-timeline";

interface TimelineTabProps {
  currentMetrics: any;
  onAddToReport: (componentId: string, title: string) => void;
}

const TimelineTab: React.FC<TimelineTabProps> = ({
  currentMetrics,
  onAddToReport,
}) => {
  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <div>
            <CardTitle>Évolution des scores ESG</CardTitle>
            <CardDescription>
              Évolution des scores ESG au fil du temps
            </CardDescription>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() =>
              onAddToReport("esg-score-timeline", "Évolution des scores ESG")
            }
          >
            Ajouter au rapport
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <ESGScoreTimeline
            timelineData={[
              {
                date: "2023 Q1",
                environment: 60,
                social: 55,
                governance: 65,
                overall: 60,
              },
              {
                date: "2023 Q2",
                environment: 65,
                social: 60,
                governance: 68,
                overall: 64,
              },
              {
                date: "2023 Q3",
                environment: 68,
                social: 63,
                governance: 70,
                overall: 67,
              },
              {
                date: "2023 Q4",
                environment: currentMetrics.environment_score,
                social: currentMetrics.social_score,
                governance: currentMetrics.governance_score,
                overall: currentMetrics.overall_esg_score,
              },
            ]}
          />
        </div>
      </CardContent>
    </Card>
  );
};

export default TimelineTab;
