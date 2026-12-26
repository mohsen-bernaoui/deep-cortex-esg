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

interface EnvironmentMetricCardsProps {
  environments: any[];
}

const EnvironmentMetricCards: React.FC<EnvironmentMetricCardsProps> = ({
  environments,
}) => {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {environments.map((env) => (
        <Card key={env._id}>
          <CardHeader>
            <CardTitle className="text-lg">{env.target_name}</CardTitle>
            <CardDescription>
              {env.environmentSpecificData?.category ??
                "Catégorie non spécifiée"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">
                  Dernière valeur:
                </span>
                <span className="font-medium">
                  {env.training_data.target.values[
                    env.training_data.target.values.length - 1
                  ].toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">
                  Prévision:
                </span>
                <span className="font-medium">
                  {env.forecasts.values[0].toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">
                  Variation:
                </span>
                <span
                  className={`font-medium ${
                    env.forecasts.values[0] >
                    env.training_data.target.values[
                      env.training_data.target.values.length - 1
                    ]
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {(
                    (env.forecasts.values[0] /
                      env.training_data.target.values[
                        env.training_data.target.values.length - 1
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
                to={`/owner/esg-metrics/model-dashboard/environment/${encodeURIComponent(
                  env.model_path
                )}/${encodeURIComponent(env.target_name)}`}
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

export default EnvironmentMetricCards;
