import type React from "react"
import { Line, LineChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

interface TimelineData {
  date: string
  environment: number
  social: number
  governance: number
  overall: number
}

interface ESGScoreTimelineProps {
  timelineData: TimelineData[]
}

const ESGScoreTimeline: React.FC<ESGScoreTimelineProps> = ({ timelineData }) => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={timelineData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="date" />
        <YAxis domain={[0, 100]} />
        <Tooltip formatter={(value) => [`${value.toFixed(1)}/100`, ""]} labelStyle={{ fontWeight: "bold" }} />
        <Legend />
        <Line
          type="monotone"
          dataKey="environment"
          name="Environnement"
          stroke="#10B981"
          activeDot={{ r: 8 }}
          strokeWidth={2}
        />
        <Line type="monotone" dataKey="social" name="Social" stroke="#3B82F6" activeDot={{ r: 8 }} strokeWidth={2} />
        <Line
          type="monotone"
          dataKey="governance"
          name="Gouvernance"
          stroke="#8B5CF6"
          activeDot={{ r: 8 }}
          strokeWidth={2}
        />
        <Line type="monotone" dataKey="overall" name="Global" stroke="#6B7280" activeDot={{ r: 8 }} strokeWidth={2} />
      </LineChart>
    </ResponsiveContainer>
  )
}

export default ESGScoreTimeline
