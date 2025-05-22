import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

const forecastData = [
  { year: 2024, value: 32.6, change: "+0.15%" },
  { year: 2025, value: 32.52, change: "-0.08%" },
  { year: 2026, value: 32.44, change: "-0.08%" },
  { year: 2027, value: 32.36, change: "-0.08%" },
  { year: 2028, value: 32.28, change: "-0.08%" },
]

export function DashboardForecast() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Prévisions Détaillées</CardTitle>
        <CardDescription>Projection sur 5 ans (2024-2028)</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Année</TableHead>
              <TableHead>Valeur Prévue (%)</TableHead>
              <TableHead>Variation</TableHead>
              <TableHead>Tendance</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {forecastData.map((item) => (
              <TableRow key={item.year}>
                <TableCell className="font-medium">{item.year}</TableCell>
                <TableCell>{item.value.toFixed(2)}%</TableCell>
                <TableCell>{item.change}</TableCell>
                <TableCell>
                  {item.change.startsWith("+") ? (
                    <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Hausse</Badge>
                  ) : (
                    <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-100">Baisse</Badge>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        <div className="mt-4 text-sm text-muted-foreground">
          <p>
            La tendance générale indique une légère baisse de la part énergétique des bâtiments sur la période
            2024-2028, avec une stabilisation progressive.
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
