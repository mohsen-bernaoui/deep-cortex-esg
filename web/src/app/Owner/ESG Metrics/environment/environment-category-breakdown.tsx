import type React from "react"
import type { Environment } from "../../types/esg-metrics/environment/environment"
import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts"

interface EnvironmentCategoryBreakdownProps {
  environmentData: Environment[]
}

const EnvironmentCategoryBreakdown: React.FC<EnvironmentCategoryBreakdownProps> = ({ environmentData }) => {
  // Count metrics by category
  const categoryCounts: Record<string, number> = {}

  environmentData.forEach((env) => {
    const category = env.environmentSpecificData?.category || "Non catégorisé"
    if (!categoryCounts[category]) {
      categoryCounts[category] = 0
    }
    categoryCounts[category] += 1
  })

  const data = Object.entries(categoryCounts).map(([category, count]) => ({
    name: category,
    value: count,
    color: getCategoryColor(category),
  }))

  function getCategoryColor(category: string): string {
    const colors: Record<string, string> = {
      Émissions: "#10B981",
      Énergie: "#34D399",
      Eau: "#60A5FA",
      Déchets: "#F59E0B",
      Biodiversité: "#84CC16",
      "Non catégorisé": "#9CA3AF",
    }

    return colors[category] || "#10B981"
  }

  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          labelLine={false}
          outerRadius={80}
          fill="#8884d8"
          dataKey="value"
          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip formatter={(value) => [`${value} métriques`, ""]} labelStyle={{ fontWeight: "bold" }} />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  )
}

export default EnvironmentCategoryBreakdown
