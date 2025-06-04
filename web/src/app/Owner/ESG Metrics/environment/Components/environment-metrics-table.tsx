"use client";

import type React from "react";
import { useState } from "react";
import type { Environment } from "@/Types/ESG Metrics/Environment/Environment";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { ArrowUpDown, Search, Filter } from "lucide-react";

interface EnvironmentMetricsTableProps {
  environmentData: Environment[];
}

const EnvironmentMetricsTable: React.FC<EnvironmentMetricsTableProps> = ({
  environmentData,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortField, setSortField] = useState<keyof Environment>("target_name");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");

  const handleSort = (field: keyof Environment) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const getPerformanceBadge = (r2: number) => {
    if (r2 >= 0.8)
      return {
        variant: "default" as const,
        label: "Excellent",
        color:
          "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400",
      };
    if (r2 >= 0.6)
      return {
        variant: "secondary" as const,
        label: "Bon",
        color:
          "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400",
      };
    if (r2 >= 0.4)
      return {
        variant: "outline" as const,
        label: "Moyen",
        color:
          "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400",
      };
    return {
      variant: "destructive" as const,
      label: "Faible",
      color: "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400",
    };
  };

  const filteredData = environmentData.filter(
    (env) =>
      env.target_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      env.model_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (env.environmentSpecificData?.category || "")
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      (env.environmentSpecificData?.subcategory || "")
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
  );

  const sortedData = [...filteredData].sort((a, b) => {
    let aValue: any = a[sortField];
    let bValue: any = b[sortField];

    if (sortField === "performance_metrics") {
      aValue = a.performance_metrics.R2 ?? 0;
      bValue = b.performance_metrics.R2 ?? 0;
    } else if (sortField === "environmentSpecificData") {
      aValue = a.environmentSpecificData?.category || "";
      bValue = b.environmentSpecificData?.category || "";
    }

    if (typeof aValue === "string" && typeof bValue === "string") {
      return sortDirection === "asc"
        ? aValue.localeCompare(bValue)
        : bValue.localeCompare(aValue);
    }

    return sortDirection === "asc" ? aValue - bValue : bValue - aValue;
  });

  return (
    <Card className="p-6">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold">
              Métriques environnementales
            </h3>
            <p className="text-sm text-muted-foreground">
              {filteredData.length} métrique{filteredData.length > 1 ? "s" : ""}{" "}
              trouvée
              {filteredData.length > 1 ? "s" : ""}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Filtres</span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Rechercher des métriques..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 border-2 focus:border-primary/50"
            />
          </div>
        </div>

        <div className="rounded-lg border-2 overflow-hidden">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow className="hover:bg-muted/70">
                <TableHead className="font-semibold">
                  <Button
                    variant="ghost"
                    onClick={() => handleSort("target_name")}
                    className="h-auto p-0 font-semibold hover:bg-transparent"
                  >
                    Nom de la métrique
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                  </Button>
                </TableHead>
                <TableHead className="font-semibold">
                  <Button
                    variant="ghost"
                    onClick={() => handleSort("environmentSpecificData")}
                    className="h-auto p-0 font-semibold hover:bg-transparent"
                  >
                    Catégorie
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                  </Button>
                </TableHead>
                <TableHead className="font-semibold">
                  <Button
                    variant="ghost"
                    onClick={() => handleSort("model_name")}
                    className="h-auto p-0 font-semibold hover:bg-transparent"
                  >
                    Modèle
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                  </Button>
                </TableHead>
                <TableHead className="font-semibold">
                  <Button
                    variant="ghost"
                    onClick={() => handleSort("performance_metrics")}
                    className="h-auto p-0 font-semibold hover:bg-transparent"
                  >
                    Performance
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                  </Button>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedData.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} className="h-32 text-center">
                    <div className="flex flex-col items-center gap-2">
                      <Search className="h-8 w-8 text-muted-foreground" />
                      <p className="text-muted-foreground">
                        Aucune métrique trouvée.
                      </p>
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                sortedData.map((env, index) => {
                  const performanceBadge = getPerformanceBadge(
                    env.performance_metrics.R2 ?? 0
                  );
                  return (
                    <TableRow
                      key={env._id}
                      className="hover:bg-muted/30 transition-colors duration-150"
                    >
                      <TableCell className="font-medium py-4">
                        <div className="flex flex-col gap-1">
                          <span className="font-semibold">
                            {env.target_name}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            ID: {env._id}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="py-4">
                        <div className="flex flex-col gap-1">
                          <Badge variant="outline" className="w-fit">
                            {env.environmentSpecificData?.category ||
                              "Non catégorisé"}
                          </Badge>
                          {env.environmentSpecificData?.subcategory && (
                            <span className="text-xs text-muted-foreground">
                              {env.environmentSpecificData.subcategory}
                            </span>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="py-4">
                        <Badge variant="secondary" className="font-mono">
                          {env.model_name}
                        </Badge>
                      </TableCell>
                      <TableCell className="py-4">
                        <div className="flex flex-col gap-2">
                          <Badge className={performanceBadge.color}>
                            {performanceBadge.label}
                          </Badge>
                          <div className="text-sm font-mono">
                            R²: {(env.performance_metrics.R2 ?? 0).toFixed(3)}
                          </div>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </Card>
  );
};

export default EnvironmentMetricsTable;
