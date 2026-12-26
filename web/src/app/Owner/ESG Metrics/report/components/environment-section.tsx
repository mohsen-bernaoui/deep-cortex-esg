"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Leaf } from "lucide-react";
import { ReportComponentRenderer } from "../report-component-renderer";

interface EnvironmentSectionProps {
  items: any[];
}

export function EnvironmentSection({ items }: EnvironmentSectionProps) {
  // Group items by pairs for 2 charts per page
  const groupedItems = [];
  for (let i = 0; i < items.length; i += 2) {
    groupedItems.push(items.slice(i, i + 2));
  }

  return (
    <div className="space-y-8">
      {groupedItems.map((group, pageIndex) => (
        <Card
          key={pageIndex}
          className="min-h-[800px] border-l-4 border-l-emerald-500"
        >
          <CardHeader className="text-center pb-6 bg-emerald-50">
            <div className="flex justify-center mb-4">
              <Leaf className="w-12 h-12 text-emerald-600" />
            </div>
            <CardTitle className="text-3xl font-bold text-emerald-800 mb-2">
              Section Environnement
            </CardTitle>
            {pageIndex === 0 && (
              <div className="text-center">
                <p className="text-lg text-emerald-700 mb-4">
                  Analyse des Performances Environnementales
                </p>
                <Separator className="mb-4" />
                <div className="text-sm text-emerald-600 max-w-3xl mx-auto leading-relaxed">
                  <p>
                    Cette section présente une analyse complète des performances
                    environnementales de l'entreprise. Les indicateurs suivants
                    permettent d'évaluer l'impact environnemental et les efforts
                    de durabilité mis en place par l'organisation.
                  </p>
                  <p className="mt-3">
                    Les graphiques ci-dessous illustrent les données collectées
                    et analysées pour mesurer l'empreinte carbone, la
                    consommation d'énergie, la gestion des déchets, et autres
                    métriques environnementales clés.
                  </p>
                </div>
              </div>
            )}
          </CardHeader>

          <CardContent className="p-8">
            <div className="space-y-8">
              {group.map((item, index) => (
                <div
                  key={item.id}
                  className="bg-white border border-emerald-100 rounded-lg p-6"
                >
                  <h3 className="text-lg font-semibold text-emerald-800 mb-4 flex items-center gap-2">
                    <Leaf className="w-5 h-5" />
                    {item.title}
                  </h3>

                  {/* RAG Description for models */}
                  {item.isModelSpecific &&
                    item.modelData?.rag_analysis?.generated_text && (
                      <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded-lg">
                        <h4 className="font-medium text-emerald-800 mb-2">
                          Analyse IA
                        </h4>
                        <p className="text-sm text-emerald-700 leading-relaxed">
                          {item.modelData.rag_analysis.generated_text}
                        </p>
                      </div>
                    )}

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <ReportComponentRenderer item={item} />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
