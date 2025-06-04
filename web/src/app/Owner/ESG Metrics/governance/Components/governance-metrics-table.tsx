"use client"

import type React from "react"
import { useState } from "react"
import type { Governance } from "@/Types/ESG Metrics/Governance/Governance"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowUpDown, Search } from "lucide-react"

interface GovernanceMetricsTableProps {
  governanceData: Governance[]
}

const GovernanceMetricsTable: React.FC<GovernanceMetricsTableProps> = ({ governanceData }) => {
  const [searchTerm, setSearchTerm] = useState("")
  const [sortField, setSortField] = useState<keyof Governance>("target_name")
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc")

  const handleSort = (field: keyof Governance) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc")
    } else {
      setSortField(field)
      setSortDirection("asc")
    }
  }

  const getPerformanceBadge = (r2: number) => {
    if (r2 >= 0.8)
      return {
        variant: "default" as const,
        label: "Excellent",
        color: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400",
      }
    if (r2 >= 0.6)
      return {
        variant: "secondary" as const,
        label: "Bon",
        color: "bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400",
      }
    if (r2 >= 0.4)
      return {
        variant: "outline" as const,
        label: "Moyen",
        color: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400",
      }
    return {
      variant: "destructive" as const,
      label: "Faible",
      color: "bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400",
    }
  }

  const filteredData = governanceData.filter(
    (gov) =>
      gov.target_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      gov.model_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (gov.governanceSpecificData?.category || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
      (gov.governanceSpecificData?.subcategory || "").toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const sortedData = [...filteredData].sort((a, b) => {
    let aValue: any = a[sortField]
    let bValue: any = b[sortField]

    if (sortField === "performance_metrics") {
      aValue = a.performance_metrics.R2 || 0
      bValue = b.performance_metrics.R2 || 0
    } else if (sortField === "governanceSpecificData") {
      aValue = a.governanceSpecificData?.category || ""
      bValue = b.governanceSpecificData?.category || ""
    }

    if (typeof aValue === "string" && typeof bValue === "string") {
      return sortDirection === "asc" ? aValue.localeCompare(bValue) : bValue.localeCompare(aValue)
    }

    return sortDirection === "asc" ? aValue - bValue : bValue - aValue
  })

  return (
    <div className="w-full h-full space-y-4">
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
          <Input
            placeholder="Rechercher..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-8 h-9 text-sm border focus:border-primary/50"
          />
        </div>
        <div className="text-xs text-muted-foreground">
          {filteredData.length} résultat{filteredData.length > 1 ? "s" : ""}
        </div>
      </div>

      <div className="rounded-md border overflow-hidden">
        <div className="max-h-[400px]">
          <Table>
            <TableHeader className="bg-muted/30 sticky top-0">
              <TableRow className="hover:bg-muted/50">
                <TableHead className="h-9 text-xs font-semibold">
                  <Button
                    variant="ghost"
                    onClick={() => handleSort("target_name")}
                    className="h-auto p-0 text-xs font-semibold hover:bg-transparent"
                  >
                    Métrique
                    <ArrowUpDown className="ml-1 h-3 w-3" />
                  </Button>
                </TableHead>
                <TableHead className="h-9 text-xs font-semibold">
                  <Button
                    variant="ghost"
                    onClick={() => handleSort("governanceSpecificData")}
                    className="h-auto p-0 text-xs font-semibold hover:bg-transparent"
                  >
                    Catégorie
                    <ArrowUpDown className="ml-1 h-3 w-3" />
                  </Button>
                </TableHead>
                <TableHead className="h-9 text-xs font-semibold">
                  <Button
                    variant="ghost"
                    onClick={() => handleSort("model_name")}
                    className="h-auto p-0 text-xs font-semibold hover:bg-transparent"
                  >
                    Modèle
                    <ArrowUpDown className="ml-1 h-3 w-3" />
                  </Button>
                </TableHead>
                <TableHead className="h-9 text-xs font-semibold">
                  <Button
                    variant="ghost"
                    onClick={() => handleSort("performance_metrics")}
                    className="h-auto p-0 text-xs font-semibold hover:bg-transparent"
                  >
                    Performance
                    <ArrowUpDown className="ml-1 h-3 w-3" />
                  </Button>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedData.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} className="h-20 text-center">
                    <div className="flex flex-col items-center gap-1">
                      <Search className="h-6 w-6 text-muted-foreground" />
                      <p className="text-sm text-muted-foreground">Aucune métrique trouvée</p>
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                sortedData.map((gov) => {
                  const performanceBadge = getPerformanceBadge(gov.performance_metrics.R2 || 0)
                  return (
                    <TableRow key={gov._id} className="hover:bg-muted/20 transition-colors duration-150">
                      <TableCell className="py-2">
                        <div className="flex flex-col gap-0.5">
                          <span className="font-medium text-sm leading-tight">{gov.target_name}</span>
                          <span className="text-xs text-muted-foreground">ID: {gov._id}</span>
                        </div>
                      </TableCell>
                      <TableCell className="py-2">
                        <div className="flex flex-col gap-0.5">
                          <Badge variant="outline" className="w-fit text-xs px-2 py-0.5">
                            {gov.governanceSpecificData?.category || "Non catégorisé"}
                          </Badge>
                          {gov.governanceSpecificData?.subcategory && (
                            <span className="text-xs text-muted-foreground">
                              {gov.governanceSpecificData.subcategory}
                            </span>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="py-2">
                        <Badge variant="secondary" className="font-mono text-xs px-2 py-0.5">
                          {gov.model_name}
                        </Badge>
                      </TableCell>
                      <TableCell className="py-2">
                        <div className="flex flex-col gap-1">
                          <Badge className={`${performanceBadge.color} text-xs px-2 py-0.5`}>
                            {performanceBadge.label}
                          </Badge>
                          <div className="text-xs font-mono">R²: {(gov.performance_metrics.R2 || 0).toFixed(3)}</div>
                        </div>
                      </TableCell>
                    </TableRow>
                  )
                })
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  )
}

export default GovernanceMetricsTable
