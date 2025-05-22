import type React from "react"
import type { BaseModelMetrics } from "../../types/esg-metrics/base-model-metrics"
import { Card, CardContent } from "../ui/card"
import { Badge } from "../ui/badge"

interface ModelOverviewProps {
  modelData: BaseModelMetrics
  category: string
}

const ModelOverview: React.FC<ModelOverviewProps> = ({ modelData, category }) => {
  const getCategoryColor = () => {
    switch (category) {
      case "environment":
        return "bg-green-100 text-green-800 hover:bg-green-100"
      case "social":
        return "bg-blue-100 text-blue-800 hover:bg-blue-100"
      case "governance":
        return "bg-purple-100 text-purple-800 hover:bg-purple-100"
      default:
        return "bg-gray-100 text-gray-800 hover:bg-gray-100"
    }
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardContent className="p-6">
          <h3 className="text-lg font-medium mb-4">Informations générales</h3>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground">Nom de la cible</p>
              <p className="font-medium">{modelData.target_name}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Chemin du modèle</p>
              <p className="font-medium">{modelData.model_path}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Nom du modèle</p>
              <p className="font-medium">{modelData.model_name}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Version</p>
              <p className="font-medium">{modelData.version || "1.0.0"}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Catégorie</p>
              <Badge className={getCategoryColor()}>{category.charAt(0).toUpperCase() + category.slice(1)}</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <h3 className="text-lg font-medium mb-4">Configuration du modèle</h3>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground">Colonne cible</p>
              <p className="font-medium">{modelData.configuration.target_column}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Colonne temporelle</p>
              <p className="font-medium">{modelData.configuration.time_column}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Période de prévision</p>
              <p className="font-medium">{modelData.configuration.forecast_period}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Nombre d'étapes de prévision</p>
              <p className="font-medium">{modelData.configuration.forecast_steps}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Caractéristiques</p>
              <div className="flex flex-wrap gap-2 mt-1">
                {modelData.configuration.feature_columns.map((feature, index) => (
                  <Badge key={index} variant="outline">
                    {feature}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default ModelOverview
