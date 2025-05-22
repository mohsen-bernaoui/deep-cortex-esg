import type React from "react"
import type { Governance } from "../../types/esg-metrics/governance/governance"
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

interface GovernanceScoreOverviewProps {
  governanceData: Governance[]
  overallScore: number
}

const GovernanceScoreOverview: React.FC<GovernanceScoreOverviewProps> = ({ governanceData, overallScore }) => {
  // Group by category and calculate average scores
  const categoryScores: Record<string, { count: number; total: number }> = {}

  governanceData.forEach((gov) => {
    const category = gov.governanceSpecificData?.category || "Non catégorisé"
    if (!categoryScores[category]) {
      categoryScores[category] = { count: 0, total: 0 }
    }

    // Calculate a score based on model performance (R²)
    const score = (gov.performance_metrics.R2 || 0) * 100
    categoryScores[category].count += 1
    categoryScores[category].total += score
  })

  const data = Object.entries(categoryScores).map(([category, { count, total }]) => ({
    name: category,
    score: total / count,
    fill: getCategoryColor(category),
  }))

  // Add overall score
  data.push({
    name: "Score Global",
    score: overallScore,
    fill: "#6B7280",
  })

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
      <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis domain={[0, 100]} />
        <Tooltip formatter={(value) => [`${value.toFixed(1)}/100`, "Score"]} labelStyle={{ fontWeight: "bold" }} />
        <Legend />
        <Bar dataKey="score" name="Score" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}

export default GovernanceScoreOverview
