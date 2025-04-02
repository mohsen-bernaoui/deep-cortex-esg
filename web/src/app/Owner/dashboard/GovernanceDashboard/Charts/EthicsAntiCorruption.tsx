

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ResponsiveContainer, FunnelChart, Funnel, LabelList, Tooltip } from "recharts"

const data = [
  { name: "Cas signalés", value: 100 },
  { name: "Enquêtes ouvertes", value: 80 },
  { name: "Cas fondés", value: 45 },
  { name: "Sanctions disciplinaires", value: 20 },
  { name: "Modifications de politiques", value: 10 },
]

interface EthicsAntiCorruptionProps {
  year: string
  region: string
  colors: string
}

export function EthicsAntiCorruption({ year, region  ,colors}: EthicsAntiCorruptionProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Éthique et lutte contre la corruption</CardTitle>
        <CardDescription>Progression des cas du signalement à la résolution</CardDescription>
      </CardHeader>
      <CardContent className="h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          <FunnelChart>
            <Tooltip formatter={(value) => `${value} cas`}  />
            <Funnel dataKey="value" data={data} isAnimationActive  fill={colors}> 
              <LabelList position="right" fill="#000" stroke="none" dataKey="name"  />
            </Funnel>
          </FunnelChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
