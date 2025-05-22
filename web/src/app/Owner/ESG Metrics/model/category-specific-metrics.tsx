import type React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface CategorySpecificData {
  category: string;
  subcategory: string;
  gri_reference: string;
}

interface CategorySpecificMetricsProps {
  data: CategorySpecificData;
  category: string;
  categoryColor: string;
  categoryBgColor: string;
}

export const CategorySpecificMetrics: React.FC<
  CategorySpecificMetricsProps
> = ({ data, category, categoryColor, categoryBgColor }) => {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className={categoryColor}>
          Informations spécifiques -{" "}
          {category.charAt(0).toUpperCase() + category.slice(1)}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <p className="text-sm font-medium text-muted-foreground">
              Catégorie
            </p>
            <p className="text-lg font-semibold">{data.category}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground">
              Sous-catégorie
            </p>
            <p className="text-lg font-semibold">{data.subcategory}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground">
              Référence GRI
            </p>
            <p className="text-lg font-semibold">{data.gri_reference}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
