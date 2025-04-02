

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ResponsiveContainer, RadialBarChart, RadialBar, Legend, Tooltip } from "recharts"

const data = [
  { name: "Systèmes sécurisés", value: 95 },
  { name: "Violations évitées", value: 98 },
  { name: "User Consent Rate", value: 85 },
  { name: "Données chiffrées", value: 99 },
]

interface DataPrivacyProps {
  year: string
  region: string
  colors: string
}

export function DataPrivacy({ year, region, colors }: DataPrivacyProps) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Confidentialité des données</CardTitle>
          <CardDescription>Indicateurs clés pour la protection et la confidentialité des données</CardDescription>
        </CardHeader>
        <CardContent className="h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <RadialBarChart className="text-indigo-500" cx="50%" cy="50%" innerRadius="10%" outerRadius="80%" barSize={10} data={data} >
              <RadialBar
                minAngle={15}
                label={{ position: "insideStart", fill: "#fff" }}
                background
                clockWise
                dataKey="value"
                fill={colors} 
              />
              <Legend iconSize={10} layout="vertical" verticalAlign="middle" align="right" />
              <Tooltip formatter={(value) => `${value}%`} />
            </RadialBarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    )
  }
