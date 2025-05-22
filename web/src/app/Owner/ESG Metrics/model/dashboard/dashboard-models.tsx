

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useEffect, useState } from "react"
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts"

const modelWeights = [
  { name: "ARIMA", value: 0.39, color: "#8884d8" },
  { name: "Régression Linéaire", value: 0.39, color: "#82ca9d" },
  { name: "ElasticNet", value: 0.22, color: "#ffc658" },
]

export function DashboardModels() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Composition du Modèle</CardTitle>
        <CardDescription>Poids des différents modèles dans l'ensemble</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={modelWeights}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {modelWeights.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `${(value * 100).toFixed(0)}%`} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-4 space-y-4">
          <div>
            <h4 className="text-sm font-medium">Caractéristiques des Modèles</h4>
            <ul className="mt-2 text-sm text-muted-foreground space-y-1">
              <li>• ARIMA (2,1,2): Modèle de série temporelle</li>
              <li>• Régression Linéaire: Modèle basé sur les caractéristiques</li>
              <li>• ElasticNet: Régression régularisée (L1 et L2)</li>
            </ul>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
