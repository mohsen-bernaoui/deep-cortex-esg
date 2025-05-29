import type React from "react"
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

interface ESGScoreComparisonProps {
  companyScores: {
    environment: number
    social: number
    governance: number
    overall: number
  }
  industryAverages: {
    environment: number
    social: number
    governance: number
    overall: number
  }
}

const ESGScoreComparison: React.FC<ESGScoreComparisonProps> = ({ companyScores, industryAverages }) => {
  const data = [
    {
      name: "Environnement",
      company: companyScores.environment,
      industry: industryAverages.environment,
    },
    {
      name: "Social",
      company: companyScores.social,
      industry: industryAverages.social,
    },
    {
      name: "Gouvernance",
      company: companyScores.governance,
      industry: industryAverages.governance,
    },
    {
      name: "Global",
      company: companyScores.overall,
      industry: industryAverages.overall,
    },
  ]

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis domain={[0, 100]} />
        <Tooltip formatter={(value) => [`${value.toFixed(1)}/100`, ""]} labelStyle={{ fontWeight: "bold" }} />
        <Legend />
        <Bar dataKey="company" name="Entreprise" fill="#10B981" radius={[4, 4, 0, 0]} />
        <Bar dataKey="industry" name="Moyenne du secteur" fill="#6B7280" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}

export default ESGScoreComparison
