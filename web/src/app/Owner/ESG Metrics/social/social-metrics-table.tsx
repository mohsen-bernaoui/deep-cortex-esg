import type React from "react";
import { useState } from "react";
import type { Social } from "@/Types/ESG Metrics/Social/Social";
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
import { ArrowUpDown, Search } from "lucide-react";
import { Link } from "react-router-dom";

interface SocialMetricsTableProps {
  socialData: Social[];
}

const SocialMetricsTable: React.FC<SocialMetricsTableProps> = ({
  socialData,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortField, setSortField] = useState<keyof Social>("target_name");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");

  const handleSort = (field: keyof Social) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const filteredData = socialData.filter(
    (soc) =>
      soc.target_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      soc.model_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (soc.socialSpecificData?.category || "")
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      (soc.socialSpecificData?.subcategory || "")
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
  );

  const sortedData = [...filteredData].sort((a, b) => {
    let aValue: any = a[sortField];
    let bValue: any = b[sortField];

    if (sortField === "performance_metrics") {
      aValue = a.performance_metrics.R2 || 0;
      bValue = b.performance_metrics.R2 || 0;
    } else if (sortField === "socialSpecificData") {
      aValue = a.socialSpecificData?.category || "";
      bValue = b.socialSpecificData?.category || "";
    }

    if (typeof aValue === "string" && typeof bValue === "string") {
      return sortDirection === "asc"
        ? aValue.localeCompare(bValue)
        : bValue.localeCompare(aValue);
    }

    return sortDirection === "asc" ? aValue - bValue : bValue - aValue;
  });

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
                <Button
                  variant="ghost"
                  onClick={() => handleSort("target_name")}
                >
                  Nom de la métrique
                  <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
              </TableHead>
              <TableHead>
                <Button
                  variant="ghost"
                  onClick={() => handleSort("socialSpecificData")}
                >
                  Catégorie
                  <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
              </TableHead>
              <TableHead>
                <Button
                  variant="ghost"
                  onClick={() => handleSort("model_name")}
                >
                  Modèle
                  <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
              </TableHead>
              <TableHead>
                <Button
                  variant="ghost"
                  onClick={() => handleSort("performance_metrics")}
                >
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
              sortedData.map((soc) => (
                <TableRow key={soc._id}>
                  <TableCell className="font-medium">
                    {soc.target_name}
                  </TableCell>
                  <TableCell>
                    {soc.socialSpecificData?.category || "Non catégorisé"}
                    {soc.socialSpecificData?.subcategory && (
                      <span className="text-muted-foreground ml-1">
                        ({soc.socialSpecificData.subcategory})
                      </span>
                    )}
                  </TableCell>
                  <TableCell>{soc.model_name}</TableCell>
                  <TableCell>
                    {(soc.performance_metrics.R2 || 0).toFixed(3)}
                  </TableCell>
                  <TableCell>
                    <Link
                      to={`/owner/esg-metrics/model-dashboard/social/${encodeURIComponent(
                        soc.model_path
                      )}/${encodeURIComponent(soc.target_name)}`}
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
  );
};

export default SocialMetricsTable;
