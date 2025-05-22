

import type React from "react"
import { useState } from "react"
import type { Governance } from "@/Types/ESG Metrics/Governance/Governance"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { ArrowUpDown, Search } from "lucide-react"
import { Link } from "react-router-dom"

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
    <div className="space-y-4">
      <div className="flex items-center">
        <div className="relative flex-1">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Rechercher des métriques..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-8"
          />
        </div>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>
                <Button variant="ghost" onClick={() => handleSort("target_name")}>
                  Nom de la métrique
                  <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
              </TableHead>
              <TableHead>
                <Button variant="ghost" onClick={() => handleSort("governanceSpecificData")}>
                  Catégorie
                  <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
              </TableHead>
              <TableHead>
                <Button variant="ghost" onClick={() => handleSort("model_name")}>
                  Modèle
                  <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
              </TableHead>
              <TableHead>
                <Button variant="ghost" onClick={() => handleSort("performance_metrics")}>
                  R²
                  <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
              </TableHead>
              <TableHead>Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedData.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="h-24 text-center">
                  Aucune métrique trouvée.
                </TableCell>
              </TableRow>
            ) : (
              sortedData.map((gov) => (
                <TableRow key={gov._id}>
                  <TableCell className="font-medium">{gov.target_name}</TableCell>
                  <TableCell>
                    {gov.governanceSpecificData?.category || "Non catégorisé"}
                    {gov.governanceSpecificData?.subcategory && (
                      <span className="text-muted-foreground ml-1">({gov.governanceSpecificData.subcategory})</span>
                    )}
                  </TableCell>
                  <TableCell>{gov.model_name}</TableCell>
                  <TableCell>{(gov.performance_metrics.R2 || 0).toFixed(3)}</TableCell>
                  <TableCell>
                    <Link
                      to={`/owner/esg-metrics/model-dashboard/governance/${encodeURIComponent(gov.model_path)}/${encodeURIComponent(gov.target_name)}`}
                    >
                      <Button variant="link" size="sm">
                        Détails
                      </Button>
                    </Link>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

export default GovernanceMetricsTable
