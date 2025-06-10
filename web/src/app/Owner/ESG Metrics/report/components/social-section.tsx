"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Users } from "lucide-react"
import { ReportComponentRenderer } from "../report-component-renderer"

interface SocialSectionProps {
  items: any[]
}

export function SocialSection({ items }: SocialSectionProps) {
  // Group items by pairs for 2 charts per page
  const groupedItems = []
  for (let i = 0; i < items.length; i += 2) {
    groupedItems.push(items.slice(i, i + 2))
  }

  return (
    <div className="space-y-8">
      {groupedItems.map((group, pageIndex) => (
        <Card key={pageIndex} className="min-h-[800px] border-l-4 border-l-sky-500">
          <CardHeader className="text-center pb-6 bg-sky-50">
            <div className="flex justify-center mb-4">
              <Users className="w-12 h-12 text-sky-600" />
            </div>
            <CardTitle className="text-3xl font-bold text-sky-800 mb-2">Section Social</CardTitle>
            {pageIndex === 0 && (
              <div className="text-center">
                <p className="text-lg text-sky-700 mb-4">Analyse des Performances Sociales</p>
                <Separator className="mb-4" />
                <div className="text-sm text-sky-600 max-w-3xl mx-auto leading-relaxed">
                  <p>
                    Cette section évalue l'impact social de l'entreprise et ses relations avec les parties prenantes.
                    Elle examine les conditions de travail, la diversité, l'inclusion, la formation des employés, et
                    l'engagement communautaire.
                  </p>
                  <p className="mt-3">
                    Les indicateurs sociaux présentés ci-dessous reflètent l'engagement de l'organisation envers ses
                    employés, ses clients, et la société dans son ensemble, contribuant ainsi à un développement durable
                    et équitable.
                  </p>
                </div>
              </div>
            )}
          </CardHeader>

          <CardContent className="p-8">
            <div className="space-y-8">
              {group.map((item, index) => (
                <div key={item.id} className="bg-white border border-sky-100 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-sky-800 mb-4 flex items-center gap-2">
                    <Users className="w-5 h-5" />
                    {item.title}
                  </h3>

                  {/* RAG Description for models */}
                  {item.isModelSpecific && item.modelData?.rag_analysis?.generated_text && (
                    <div className="mb-6 p-4 bg-sky-50 border border-sky-200 rounded-lg">
                      <h4 className="font-medium text-sky-800 mb-2">Analyse IA</h4>
                      <p className="text-sm text-sky-700 leading-relaxed">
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
