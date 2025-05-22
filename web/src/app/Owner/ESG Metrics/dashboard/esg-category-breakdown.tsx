import type React from "react"
import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts"

interface ESGCategoryBreakdownProps {
  environmentCount: number
  socialCount: number
  governanceCount: number
}

const ESGCategoryBreakdown: React.FC<ESGCategoryBreakdownProps> = ({
  environmentCount,
  socialCount,
  governanceCount,
}) => {
  const data = [
    {
      name: "Environnement",
      value: environmentCount,
      color: "#10B981",
    },
    {
      name: "Social",
      value: socialCount,
      color: "#3B82F6",
    },
    {
      name: "Gouvernance",
      value: governanceCount,
      color: "#8B5CF6",
    },
  ]

  const total = environmentCount + socialCount + governanceCount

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
        <Tooltip
          formatter={(value) => [`${value} métriques (${((value / total) * 100).toFixed(1)}%)`, ""]}
          labelStyle={{ fontWeight: "bold" }}
        />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  )
}

export default ESGCategoryBreakdown
