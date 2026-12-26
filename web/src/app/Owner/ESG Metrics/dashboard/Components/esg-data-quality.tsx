import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, AlertCircle, XCircle, Clock } from "lucide-react";
import type React from "react";

interface ESGDataQualityProps {
  qualityScore?: number; // Make optional with ?
  completenessScore?: number; // Make optional with ?
  generatedAt?: Date; // Make optional with ?
}

const ESGDataQuality: React.FC<ESGDataQualityProps> = ({
  qualityScore = 0, // Default value
  completenessScore = 0, // Default value
  generatedAt = new Date(), // Default value
}) => {
  const getQualityLabel = (score: number) => {
    if (score >= 90) return "Excellent";
    if (score >= 75) return "Très bon";
    if (score >= 60) return "Bon";
    if (score >= 40) return "Moyen";
    if (score >= 20) return "Faible";
    return "Très faible";
  };

  const getQualityColor = (score: number) => {
    if (score >= 90) return "text-green-600";
    if (score >= 75) return "text-green-500";
    if (score >= 60) return "text-yellow-500";
    if (score >= 40) return "text-orange-500";
    if (score >= 20) return "text-red-500";
    return "text-red-600";
  };

  const getQualityIcon = (score: number) => {
    if (score >= 75) return <CheckCircle className="h-5 w-5 text-green-500" />;
    if (score >= 40) return <AlertCircle className="h-5 w-5 text-yellow-500" />;
    return <XCircle className="h-5 w-5 text-red-500" />;
  };

  const getQualityBadgeVariant = (
    score: number
  ): "default" | "secondary" | "destructive" | "outline" => {
    if (score >= 75) return "default";
    if (score >= 40) return "secondary";
    return "destructive";
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <Card className="p-6 border-2 hover:shadow-lg transition-shadow duration-200">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-primary/10 rounded-lg">
              {getQualityIcon(qualityScore)}
            </div>
            <h3 className="text-lg font-semibold">Qualité des données</h3>
          </div>

          <div className="space-y-6">
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-muted-foreground">
                  Score de qualité
                </span>
                <div className="flex items-center gap-2">
                  <Badge
                    variant={getQualityBadgeVariant(qualityScore)}
                    className="font-semibold"
                  >
                    {getQualityLabel(qualityScore)}
                  </Badge>
                  <span
                    className={`font-bold text-lg ${getQualityColor(
                      qualityScore
                    )}`}
                  >
                    {qualityScore.toFixed(1)}%
                  </span>
                </div>
              </div>
              <Progress value={qualityScore} className="h-3 bg-muted/50" />
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-muted-foreground">
                  Complétude des données
                </span>
                <div className="flex items-center gap-2">
                  <Badge
                    variant={getQualityBadgeVariant(completenessScore)}
                    className="font-semibold"
                  >
                    {getQualityLabel(completenessScore)}
                  </Badge>
                  <span
                    className={`font-bold text-lg ${getQualityColor(
                      completenessScore
                    )}`}
                  >
                    {completenessScore.toFixed(1)}%
                  </span>
                </div>
              </div>
              <Progress value={completenessScore} className="h-3 bg-muted/50" />
            </div>
          </div>
        </Card>

        <Card className="p-6 border-2 hover:shadow-lg transition-shadow duration-200">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
              <Clock className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="text-lg font-semibold">
              Informations sur les données
            </h3>
          </div>

          <div className="space-y-6">
            <div className="p-4 bg-muted/30 rounded-lg">
              <p className="text-sm font-medium text-muted-foreground mb-1">
                Date de génération
              </p>
              <p className="font-semibold text-lg">
                {generatedAt.toLocaleDateString("fr-FR", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
              <p className="text-sm text-muted-foreground">
                {generatedAt.toLocaleTimeString("fr-FR")}
              </p>
            </div>

            <div>
              <p className="text-sm font-medium text-muted-foreground mb-3">
                Recommandations
              </p>
              <div className="space-y-2">
                {qualityScore < 80 && (
                  <div className="flex items-start gap-2 p-2 bg-orange-50 dark:bg-orange-900/10 rounded-md">
                    <AlertCircle className="h-4 w-4 text-orange-500 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">
                      Améliorer la qualité des données sources
                    </span>
                  </div>
                )}
                {completenessScore < 80 && (
                  <div className="flex items-start gap-2 p-2 bg-orange-50 dark:bg-orange-900/10 rounded-md">
                    <AlertCircle className="h-4 w-4 text-orange-500 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">
                      Compléter les données manquantes
                    </span>
                  </div>
                )}
                <div className="flex items-start gap-2 p-2 bg-blue-50 dark:bg-blue-900/10 rounded-md">
                  <CheckCircle className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
                  <span className="text-sm">
                    Mettre à jour les données régulièrement
                  </span>
                </div>
                <div className="flex items-start gap-2 p-2 bg-blue-50 dark:bg-blue-900/10 rounded-md">
                  <CheckCircle className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
                  <span className="text-sm">
                    Vérifier la cohérence des données entre les périodes
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default ESGDataQuality;
