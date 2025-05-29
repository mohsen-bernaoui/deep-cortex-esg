import type React from "react"
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

interface ESGScoreOverviewProps {
  environmentScore: number
  socialScore: number
  governanceScore: number
  overallScore: number
}

const ESGScoreOverview: React.FC<ESGScoreOverviewProps> = ({
  environmentScore,
  socialScore,
  governanceScore,
  overallScore,
}) => {
  const data = [
    {
      name: "Environnement",
      score: environmentScore,
      fill: "#10B981",
    },
    {
      name: "Social",
      score: socialScore,
      fill: "#3B82F6",
    },
    {
      name: "Gouvernance",
      score: governanceScore,
      fill: "#8B5CF6",
    },
    {
      name: "Global",
      score: overallScore,
      fill: "#6B7280",
    },
  ]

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

export default ESGScoreOverview
