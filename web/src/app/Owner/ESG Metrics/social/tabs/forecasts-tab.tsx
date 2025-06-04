import type React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import SocialForecastChart from "../Components/social-forecast-chart";
import SocialMetricCards from "../Layouts/social-metric-cards";

interface ForecastsTabProps {
  socials: any[];
  onAddToReport: (componentId: string, title: string) => void;
}

const ForecastsTab: React.FC<ForecastsTabProps> = ({
  socials,
  onAddToReport,
}) => {
  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>Prévisions sociales</CardTitle>
              <CardDescription>
                Prévisions des métriques sociales
              </CardDescription>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                onAddToReport("social-forecast-chart", "Prévisions sociales")
              }
            >
              Ajouter au rapport
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <SocialForecastChart socialData={socials[0]} />
          </div>
        </CardContent>
      </Card>

      <SocialMetricCards socials={socials} />
    </>
  );
};

export default ForecastsTab;
