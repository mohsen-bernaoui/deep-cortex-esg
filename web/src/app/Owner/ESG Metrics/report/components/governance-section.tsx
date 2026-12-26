"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Building2 } from "lucide-react"
import { ReportComponentRenderer } from "../report-component-renderer"

interface GovernanceSectionProps {
  items: any[]
}

export function GovernanceSection({ items }: GovernanceSectionProps) {
  // Group items by pairs for 2 charts per page
  const groupedItems = []
  for (let i = 0; i < items.length; i += 2) {
    groupedItems.push(items.slice(i, i + 2))
  }

  return (
    <div className="space-y-8">
      {groupedItems.map((group, pageIndex) => (
        <Card key={pageIndex} className="min-h-[800px] border-l-4 border-l-purple-500">
          <CardHeader className="text-center pb-6 bg-purple-50">
            <div className="flex justify-center mb-4">
              <Building2 className="w-12 h-12 text-purple-600" />
            </div>
            <CardTitle className="text-3xl font-bold text-purple-800 mb-2">Section Gouvernance</CardTitle>
            {pageIndex === 0 && (
              <div className="text-center">
                <p className="text-lg text-purple-700 mb-4">Analyse de la Gouvernance d'Entreprise</p>
                <Separator className="mb-4" />
                <div className="text-sm text-purple-600 max-w-3xl mx-auto leading-relaxed">
                  <p>
                    Cette section examine la structure de gouvernance de l'entreprise, incluant la composition du
                    conseil d'administration, les politiques de transparence, la gestion des risques, et les pratiques
                    éthiques mises en place.
                  </p>
                  <p className="mt-3">
                    Les métriques de gouvernance présentées ci-dessous évaluent la qualité du leadership, l'indépendance
                    des organes de contrôle, la protection des droits des actionnaires, et l'efficacité des processus de
                    prise de décision stratégique.
                  </p>
                </div>
              </div>
            )}
          </CardHeader>

          <CardContent className="p-8">
            <div className="space-y-8">
              {group.map((item, index) => (
                <div key={item.id} className="bg-white border border-purple-100 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-purple-800 mb-4 flex items-center gap-2">
                    <Building2 className="w-5 h-5" />
                    {item.title}
                  </h3>

                  {/* RAG Description for models */}
                  {item.isModelSpecific && item.modelData?.rag_analysis?.generated_text && (
                    <div className="mb-6 p-4 bg-purple-50 border border-purple-200 rounded-lg">
                      <h4 className="font-medium text-purple-800 mb-2">Analyse IA</h4>
                      <p className="text-sm text-purple-700 leading-relaxed">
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
  )
}
