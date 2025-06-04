import type React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import SocialMetricsTable from "../Components/social-metrics-table";

interface MetricsTabProps {
  socials: any[];
  onAddToReport: (componentId: string, title: string) => void;
}

const MetricsTab: React.FC<MetricsTabProps> = ({ socials, onAddToReport }) => {
  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <div>
            <CardTitle>Métriques sociales</CardTitle>
            <CardDescription>
              Liste des métriques sociales suivies
            </CardDescription>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() =>
              onAddToReport("social-metrics-table", "Métriques sociales")
            }
          >
            Ajouter au rapport
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <SocialMetricsTable socialData={socials} />
      </CardContent>
    </Card>
  );
};

export default MetricsTab;
