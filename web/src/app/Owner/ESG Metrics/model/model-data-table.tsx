"use client"

import type React from "react"
import { useState } from "react"
import type { BaseModelMetrics } from "../../types/esg-metrics/base-model-metrics"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs"
import { Input } from "../ui/input"
import { Button } from "../ui/button"
import { Search, Download } from "lucide-react"

interface ModelDataTableProps {
  modelData: BaseModelMetrics
}

const ModelDataTable: React.FC<ModelDataTableProps> = ({ modelData }) => {
  const [searchTerm, setSearchTerm] = useState("")

  // Prepare training data
  const trainingData = modelData.training_data.target.dates.map((date, index) => ({
    date,
    target: modelData.training_data.target.values[index],
    ...modelData.training_data.feature_columns.reduce(
      (acc, feature, featureIndex) => {
        acc[feature] = modelData.training_data.last_features[featureIndex]
        return acc
      },
      {} as Record<string, number>,
    ),
  }))

  // Prepare test data
  const testData = modelData.test_data.actual.dates.map((date, index) => ({
    date,
    actual: modelData.test_data.actual.values[index],
    predicted: modelData.test_data.predicted.values[index],
  }))

  // Prepare forecast data
  const forecastData = modelData.forecasts.dates.map((date, index) => ({
    date,
    forecast: modelData.forecasts.values[index],
  }))

  // Filter data based on search term
  const filteredTrainingData = trainingData.filter((row) =>
    Object.values(row).some((value) => value.toString().toLowerCase().includes(searchTerm.toLowerCase())),
  )

  const filteredTestData = testData.filter((row) =>
    Object.values(row).some((value) => value.toString().toLowerCase().includes(searchTerm.toLowerCase())),
  )

  const filteredForecastData = forecastData.filter((row) =>
    Object.values(row).some((value) => value.toString().toLowerCase().includes(searchTerm.toLowerCase())),
  )

  // Export data to CSV
  const exportToCSV = (data: any[], filename: string) => {
    if (data.length === 0) return

    const headers = Object.keys(data[0])
    const csvRows = [
      headers.join(","),
      ...data.map((row) =>
        headers
          .map((header) => {
            const value = row[header]
            return typeof value === "string" && value.includes(",") ? `"${value}"` : value
          })
          .join(","),
      ),
    ]

    const csvString = csvRows.join("\n")
    const blob = new Blob([csvString], { type: "text/csv;charset=utf-8;" })
    const url = URL.createObjectURL(blob)

    const link = document.createElement("a")
    link.setAttribute("href", url)
    link.setAttribute("download", filename)
    link.style.visibility = "hidden"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="relative flex-1">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Rechercher dans les données..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-8"
          />
        </div>
      </div>

      <Tabs defaultValue="training" className="w-full">
        <TabsList>
          <TabsTrigger value="training">Données d'entraînement</TabsTrigger>
          <TabsTrigger value="test">Données de test</TabsTrigger>
          <TabsTrigger value="forecast">Prévisions</TabsTrigger>
        </TabsList>

        <TabsContent value="training">
          <div className="flex justify-end mb-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => exportToCSV(trainingData, `${modelData.target_name}_training_data.csv`)}
            >
              <Download className="w-4 h-4 mr-2" />
              Exporter CSV
            </Button>
          </div>

          <div className="rounded-md border overflow-hidden">
            <div className="max-h-96 overflow-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Cible ({modelData.configuration.target_column})</TableHead>
                    {modelData.training_data.feature_columns.map((feature, index) => (
                      <TableHead key={index}>{feature}</TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredTrainingData.length === 0 ? (
                    <TableRow>
                      <TableCell
                        colSpan={2 + modelData.training_data.feature_columns.length}
                        className="h-24 text-center"
                      >
                        Aucune donnée trouvée.
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredTrainingData.map((row, index) => (
                      <TableRow key={index}>
                        <TableCell>{new Date(row.date).toLocaleDateString("fr-FR")}</TableCell>
                        <TableCell>{row.target.toFixed(2)}</TableCell>
                        {modelData.training_data.feature_columns.map((feature, featureIndex) => (
                          <TableCell key={featureIndex}>{row[feature]?.toFixed(2) || "N/A"}</TableCell>
                        ))}
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="test">
          <div className="flex justify-end mb-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => exportToCSV(testData, `${modelData.target_name}_test_data.csv`)}
            >
              <Download className="w-4 h-4 mr-2" />
              Exporter CSV
            </Button>
          </div>

          <div className="rounded-md border overflow-hidden">
            <div className="max-h-96 overflow-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Valeur réelle</TableHead>
                    <TableHead>Valeur prédite</TableHead>
                    <TableHead>Erreur</TableHead>
                    <TableHead>Erreur (%)</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredTestData.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={5} className="h-24 text-center">
                        Aucune donnée trouvée.
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredTestData.map((row, index) => {
                      const error = row.predicted - row.actual
                      const percentError = (error / row.actual) * 100

                      return (
                        <TableRow key={index}>
                          <TableCell>{new Date(row.date).toLocaleDateString("fr-FR")}</TableCell>
                          <TableCell>{row.actual.toFixed(2)}</TableCell>
                          <TableCell>{row.predicted.toFixed(2)}</TableCell>
                          <TableCell className={error < 0 ? "text-red-600" : "text-green-600"}>
                            {error.toFixed(2)}
                          </TableCell>
                          <TableCell className={percentError < 0 ? "text-red-600" : "text-green-600"}>
                            {percentError.toFixed(2)}%
                          </TableCell>
                        </TableRow>
                      )
                    })
                  )}
                </TableBody>
              </Table>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="forecast">
          <div className="flex justify-end mb-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => exportToCSV(forecastData, `${modelData.target_name}_forecast_data.csv`)}
            >
              <Download className="w-4 h-4 mr-2" />
              Exporter CSV
            </Button>
          </div>

          <div className="rounded-md border overflow-hidden">
            <div className="max-h-96 overflow-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Prévision</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredForecastData.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={2} className="h-24 text-center">
                        Aucune donnée trouvée.
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredForecastData.map((row, index) => (
                      <TableRow key={index}>
                        <TableCell>{new Date(row.date).toLocaleDateString("fr-FR")}</TableCell>
                        <TableCell>{row.forecast.toFixed(2)}</TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default ModelDataTable
