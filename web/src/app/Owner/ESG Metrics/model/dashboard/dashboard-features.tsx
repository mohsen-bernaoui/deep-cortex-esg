import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const topFeatures = [
  { name: "Émissions de CO2 des Bâtiments (Mt CO2e)", value: "4.08", importance: "Élevée" },
  { name: "Émissions de N2O des Bâtiments (Mt CO2e)", value: "0.16", importance: "Élevée" },
  { name: "Production d'électricité à partir de gaz naturel (%)", value: "96.06", importance: "Élevée" },
  { name: "Importations nettes d'énergie (% de l'utilisation)", value: "52.36", importance: "Moyenne" },
  { name: "Répartition énergie Transport (%)", value: "19.82", importance: "Moyenne" },
  { name: "Population urbaine (%)", value: "68.64", importance: "Moyenne" },
  { name: "Exposition moyenne annuelle à la pollution PM2.5", value: "22.57", importance: "Faible" },
  { name: "Terres arables (% de la superficie des terres)", value: "16.78", importance: "Faible" },
]

export function DashboardFeatures() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Variables Explicatives Principales</CardTitle>
        <CardDescription>Caractéristiques les plus influentes dans le modèle</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[50%]">Variable</TableHead>
              <TableHead>Valeur Actuelle</TableHead>
              <TableHead>Importance</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {topFeatures.map((feature) => (
              <TableRow key={feature.name}>
                <TableCell className="font-medium">{feature.name}</TableCell>
                <TableCell>{feature.value}</TableCell>
                <TableCell>
                  <span
                    className={
                      feature.importance === "Élevée"
                        ? "text-red-600 font-medium"
                        : feature.importance === "Moyenne"
                          ? "text-amber-600 font-medium"
                          : "text-blue-600 font-medium"
                    }
                  >
                    {feature.importance}
                  </span>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
