

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useEffect, useState } from "react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"

// Données historiques, de test et de prévision
const historicalData = [
  { date: "1990", value: 27.61 },
  { date: "1991", value: 26.92 },
  { date: "1992", value: 26.64 },
  { date: "1993", value: 28.7 },
  { date: "1994", value: 30.16 },
  { date: "1995", value: 31.19 },
  { date: "1996", value: 31.75 },
  { date: "1997", value: 32.19 },
  { date: "1998", value: 31.11 },
  { date: "1999", value: 29.73 },
  { date: "2000", value: 33.93 },
  { date: "2001", value: 34.38 },
  { date: "2002", value: 33.24 },
  { date: "2003", value: 34.5 },
  { date: "2004", value: 34.65 },
  { date: "2005", value: 33.67 },
  { date: "2006", value: 31.32 },
  { date: "2007", value: 29.9 },
  { date: "2008", value: 27.78 },
  { date: "2009", value: 28.05 },
  { date: "2010", value: 26.89 },
  { date: "2011", value: 27.46 },
  { date: "2012", value: 27.28 },
  { date: "2013", value: 28.1 },
  { date: "2014", value: 29.41 },
  { date: "2015", value: 30.66 },
  { date: "2016", value: 31.27 },
  { date: "2017", value: 32.87 },
]

const testData = [
  { date: "2018", actual: 33.21, predicted: 33.34 },
  { date: "2019", actual: 33.46, predicted: 33.35 },
  { date: "2020", actual: 33.38, predicted: 33.19 },
  { date: "2021", actual: 31.58, predicted: 31.66 },
  { date: "2022", actual: 32.45, predicted: 32.46 },
  { date: "2023", actual: 32.45, predicted: 32.6 },
]

const forecastData = [
  { date: "2023", value: 32.45 },
  { date: "2024", value: 32.6 },
  { date: "2025", value: 32.52 },
  { date: "2026", value: 32.44 },
  { date: "2027", value: 32.36 },
  { date: "2028", value: 32.28 },
]

// Combinaison des données pour l'affichage complet
const combinedData = [
  ...historicalData.map((item) => ({ date: item.date, historique: item.value })),
  ...testData.map((item) => ({
    date: item.date,
    historique: null,
    actuel: item.actual,
    prédit: item.predicted,
  })),
  ...forecastData.slice(1).map((item) => ({
    date: item.date,
    prévision: item.value,
  })),
]

export function DashboardCharts() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Évolution de la Répartition Énergétique des Bâtiments</CardTitle>
        <CardDescription>Données historiques, prédictions et prévisions (en pourcentage)</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="all">
          <TabsList className="mb-4">
            <TabsTrigger value="all">Vue Complète</TabsTrigger>
            <TabsTrigger value="historical">Historique</TabsTrigger>
            <TabsTrigger value="test">Test & Validation</TabsTrigger>
            <TabsTrigger value="forecast">Prévisions</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={combinedData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis domain={[25, 36]} />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="historique"
                  stroke="#8884d8"
                  name="Historique"
                  strokeWidth={2}
                  dot={{ r: 1 }}
                  activeDot={{ r: 5 }}
                />
                <Line type="monotone" dataKey="actuel" stroke="#82ca9d" name="Valeur Réelle" strokeWidth={2} />
                <Line
                  type="monotone"
                  dataKey="prédit"
                  stroke="#ff7300"
                  name="Valeur Prédite"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                />
                <Line type="monotone" dataKey="prévision" stroke="#ff0000" name="Prévision" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </TabsContent>

          <TabsContent value="historical" className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={historicalData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis domain={[25, 36]} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="value" stroke="#8884d8" name="Historique" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </TabsContent>

          <TabsContent value="test" className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={testData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis domain={[30, 34]} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="actual" stroke="#82ca9d" name="Valeur Réelle" strokeWidth={2} />
                <Line
                  type="monotone"
                  dataKey="predicted"
                  stroke="#ff7300"
                  name="Valeur Prédite"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                />
              </LineChart>
            </ResponsiveContainer>
          </TabsContent>

          <TabsContent value="forecast" className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={forecastData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis domain={[31, 33]} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="value" stroke="#ff0000" name="Prévision" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
