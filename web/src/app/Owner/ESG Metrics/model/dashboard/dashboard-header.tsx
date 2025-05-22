

import { Card, CardContent } from "@/components/ui/card"
import { ModeToggle } from "@/components/mode-toggle"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useState } from "react"
import { ArrowDown, ArrowUp, BarChart3, LineChart, PieChart } from "lucide-react"

export function DashboardHeader() {
  const [period, setPeriod] = useState("all")

  return (
    <div className="space-y-4 mb-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Tableau de Bord Énergétique</h1>
          <p className="text-muted-foreground mt-1">Analyse de la Répartition Énergétique des Bâtiments en France</p>
        </div>
        <div className="flex items-center gap-4">
          <Tabs defaultValue="all" className="hidden md:block" onValueChange={setPeriod}>
            <TabsList>
              <TabsTrigger value="all">Toutes les données</TabsTrigger>
              <TabsTrigger value="year">Dernière année</TabsTrigger>
              <TabsTrigger value="5years">5 ans</TabsTrigger>
            </TabsList>
          </Tabs>
          <div className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100 px-3 py-1 rounded-full text-sm font-medium">
            Mise à jour: 29 Avril 2025
          </div>
          <ModeToggle />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-muted-foreground">Valeur Actuelle</p>
                <LineChart className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="flex items-baseline mt-2">
                <p className="text-2xl font-bold">32.45%</p>
                <span className="ml-2 text-sm font-medium text-green-600 dark:text-green-400 flex items-center">
                  <ArrowUp className="h-4 w-4 mr-1" />
                  0.01%
                </span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">Répartition énergétique des bâtiments</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-muted-foreground">Prévision 2028</p>
                <BarChart3 className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="flex items-baseline mt-2">
                <p className="text-2xl font-bold">32.28%</p>
                <span className="ml-2 text-sm font-medium text-amber-600 dark:text-amber-400 flex items-center">
                  <ArrowDown className="h-4 w-4 mr-1" />
                  0.52%
                </span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">Tendance à la baisse légère</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-muted-foreground">Précision du Modèle</p>
                <PieChart className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="flex items-baseline mt-2">
                <p className="text-2xl font-bold">96.37%</p>
                <span className="ml-2 text-sm font-medium text-green-600 dark:text-green-400 flex items-center">
                  <ArrowUp className="h-4 w-4 mr-1" />
                  R²
                </span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">Coefficient de détermination</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-muted-foreground">Erreur Moyenne</p>
                <LineChart className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="flex items-baseline mt-2">
                <p className="text-2xl font-bold">0.29%</p>
                <span className="ml-2 text-sm font-medium text-green-600 dark:text-green-400 flex items-center">
                  <ArrowDown className="h-4 w-4 mr-1" />
                  MAE
                </span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">Erreur absolue moyenne</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
