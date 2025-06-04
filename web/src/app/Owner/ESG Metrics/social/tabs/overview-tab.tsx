import type React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import SocialScoreOverview from "../Components/social-score-overview";
import SocialCategoryBreakdown from "../Components/social-category-breakdown";

interface OverviewTabProps {
  currentMetrics: any;
  socials: any[];
  onAddToReport: (componentId: string, title: string) => void;
}

const OverviewTab: React.FC<OverviewTabProps> = ({
  currentMetrics,
  socials,
  onAddToReport,
}) => {
  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>Vue d'ensemble des scores sociaux</CardTitle>
              <CardDescription>
                Répartition des scores par catégorie sociale
              </CardDescription>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                onAddToReport(
                  "social-score-overview",
                  "Vue d'ensemble des scores sociaux"
                )
              }
            >
              Ajouter au rapport
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <SocialScoreOverview
              socialData={socials}
              overallScore={currentMetrics.social_score}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>Répartition par catégorie</CardTitle>
              <CardDescription>
                Répartition des métriques par catégorie sociale
              </CardDescription>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                onAddToReport(
                  "social-category-breakdown",
                  "Répartition par catégorie sociale"
                )
              }
            >
              Ajouter au rapport
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <SocialCategoryBreakdown socialData={socials} />
          </div>
        </CardContent>
      </Card>
    </>
  );
};

export default OverviewTab;
