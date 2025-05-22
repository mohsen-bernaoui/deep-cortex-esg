import type React from "react"
import type { Governance } from "../../types/esg-metrics/governance/governance"
import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts"

interface GovernanceCategoryBreakdownProps {
  governanceData: Governance[]
}

const GovernanceCategoryBreakdown: React.FC<GovernanceCategoryBreakdownProps> = ({ governanceData }) => {
  // Count metrics by category
  const categoryCounts: Record<string, number> = {}

  governanceData.forEach((gov) => {
    const category = gov.governanceSpecificData?.category || "Non catégorisé"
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
      Éthique: "#8B5CF6",
      Conformité: "#A78BFA",
      Transparence: "#C4B5FD",
      "Anti-corruption": "#7C3AED",
      "Non catégorisé": "#9CA3AF",
    }

    return colors[category] || "#8B5CF6"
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

export default GovernanceCategoryBreakdown
