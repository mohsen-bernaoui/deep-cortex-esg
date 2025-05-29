import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type React from "react";

interface ESGDataQualityProps {
  qualityScore: number;
  completenessScore: number;
  generatedAt: Date;
}

const ESGDataQuality: React.FC<ESGDataQualityProps> = ({
  qualityScore,
  completenessScore,
  generatedAt,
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

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <Card className="p-6">
          <h3 className="text-lg font-medium mb-4">Qualité des données</h3>
          <div className="space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">
                  Score de qualité
                </span>
                <span
                  className={`font-medium ${getQualityColor(qualityScore)}`}
                >
                  {qualityScore.toFixed(1)}% - {getQualityLabel(qualityScore)}
                </span>
              </div>
              <Progress value={qualityScore} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">
                  Complétude des données
                </span>
                <span
                  className={`font-medium ${getQualityColor(
                    completenessScore
                  )}`}
                >
                  {completenessScore.toFixed(1)}% -{" "}
                  {getQualityLabel(completenessScore)}
                </span>
              </div>
              <Progress value={completenessScore} className="h-2" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-medium mb-4">
            Informations sur les données
          </h3>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground">
                Date de génération
              </p>
              <p className="font-medium">
                {generatedAt.toLocaleDateString("fr-FR")}
              </p>
              <p className="text-sm text-muted-foreground">
                {generatedAt.toLocaleTimeString("fr-FR")}
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Recommandations</p>
              <ul className="list-disc list-inside text-sm mt-2 space-y-1">
                {qualityScore < 80 && (
                  <li>Améliorer la qualité des données sources</li>
                )}
                {completenessScore < 80 && (
                  <li>Compléter les données manquantes</li>
                )}
                <li>Mettre à jour les données régulièrement</li>
                <li>Vérifier la cohérence des données entre les périodes</li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default ESGDataQuality;
