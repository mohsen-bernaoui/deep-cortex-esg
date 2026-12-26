"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { PieChart, Leaf, Users, Building2, BarChart3 } from "lucide-react"

interface ReportSummaryProps {
  reportItems: any[]
}

export function ReportSummary({ reportItems }: ReportSummaryProps) {
  const environmentCount = reportItems.filter((item) => item.category === "environment").length
  const socialCount = reportItems.filter((item) => item.category === "social").length
  const governanceCount = reportItems.filter((item) => item.category === "governance").length
  const generalCount = reportItems.filter((item) => item.category === "general").length
  const modelComponents = reportItems.filter((item) => item.isModelSpecific)

  return (
    <Card className="mb-8 overflow-hidden border-green-100">
      <CardHeader className="bg-green-50 border-b border-green-100">
        <CardTitle className="flex items-center gap-2 text-green-800">
          <PieChart className="w-5 h-5" />
          Résumé du Rapport
        </CardTitle>
        <CardDescription>Vue d'ensemble des composants inclus dans votre rapport</CardDescription>
      </CardHeader>
      <CardContent className="p-6">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
          <div className="bg-gray-50 rounded-lg p-4 text-center border border-gray-100">
            <div className="text-2xl font-bold text-gray-700">{reportItems.length}</div>
            <div className="text-sm text-muted-foreground">Total</div>
          </div>
          <div className="bg-emerald-50 rounded-lg p-4 text-center border border-emerald-100">
            <div className="text-2xl font-bold text-emerald-700">{environmentCount}</div>
            <div className="text-sm text-emerald-600 flex items-center justify-center gap-1">
              <Leaf className="w-3.5 h-3.5" />
              <span>Environnement</span>
            </div>
          </div>
          <div className="bg-sky-50 rounded-lg p-4 text-center border border-sky-100">
            <div className="text-2xl font-bold text-sky-700">{socialCount}</div>
            <div className="text-sm text-sky-600 flex items-center justify-center gap-1">
              <Users className="w-3.5 h-3.5" />
              <span>Social</span>
            </div>
          </div>
          <div className="bg-purple-50 rounded-lg p-4 text-center border border-purple-100">
            <div className="text-2xl font-bold text-purple-700">{governanceCount}</div>
            <div className="text-sm text-purple-600 flex items-center justify-center gap-1">
              <Building2 className="w-3.5 h-3.5" />
              <span>Gouvernance</span>
            </div>
          </div>
          <div className="bg-amber-50 rounded-lg p-4 text-center border border-amber-100">
            <div className="text-2xl font-bold text-amber-700">{generalCount}</div>
            <div className="text-sm text-amber-600 flex items-center justify-center gap-1">
              <PieChart className="w-3.5 h-3.5" />
              <span>Général</span>
            </div>
          </div>
          <div className="bg-indigo-50 rounded-lg p-4 text-center border border-indigo-100">
            <div className="text-2xl font-bold text-indigo-700">{modelComponents.length}</div>
            <div className="text-sm text-indigo-600 flex items-center justify-center gap-1">
              <BarChart3 className="w-3.5 h-3.5" />
              <span>Modèles</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
