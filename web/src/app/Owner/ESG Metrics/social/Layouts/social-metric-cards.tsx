import type React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

interface SocialMetricCardsProps {
  socials: any[];
}

const SocialMetricCards: React.FC<SocialMetricCardsProps> = ({ socials }) => {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {socials.map((soc) => (
        <Card key={soc._id}>
          <CardHeader>
            <CardTitle className="text-lg">{soc.target_name}</CardTitle>
            <CardDescription>
              {soc.socialSpecificData?.category ?? "Catégorie non spécifiée"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">
                  Dernière valeur:
                </span>
                <span className="font-medium">
                  {soc.training_data.target.values[
                    soc.training_data.target.values.length - 1
                  ].toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">
                  Prévision:
                </span>
                <span className="font-medium">
                  {soc.forecasts.values[0].toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">
                  Variation:
                </span>
                <span
                  className={`font-medium ${
                    soc.forecasts.values[0] >
                    soc.training_data.target.values[
                      soc.training_data.target.values.length - 1
                    ]
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {(
                    (soc.forecasts.values[0] /
                      soc.training_data.target.values[
                        soc.training_data.target.values.length - 1
                      ] -
                      1) *
                    100
                  ).toFixed(2)}
                  %
                </span>
              </div>
            </div>
            <div className="mt-4">
              <Link
                to={`/owner/esg-metrics/model-dashboard/social/${encodeURIComponent(
                  soc.model_path
                )}/${encodeURIComponent(soc.target_name)}`}
              >
                <Button variant="outline" className="w-full">
                  Voir les détails
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default SocialMetricCards;
