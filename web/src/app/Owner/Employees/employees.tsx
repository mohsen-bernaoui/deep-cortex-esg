import { useCallback, useState } from "react";
import { useSelector } from "react-redux";
import { Button } from "@/components/ui/button";
import { Download, Upload } from "lucide-react";
import EmployeeFilters from "./EmployeeFilters";
import EmployeeTable from "./EmployeeTable";
import type { RootState } from "@/Redux/Store";

export type EmployeeFilters = {
  activeOnly: boolean;
  verifiedOnly: boolean;
  gender: "" | "Male" | "Female" | "Other";
  department: string;
  dateJoined: Date | null;
  sortBy: string;
  search: string;
};

export default function EmployeesManagement() {
  const companyInfo = useSelector(
    (state: RootState) => state.CompanyInformation.companyInformation
  );
  const [filters, setFilters] = useState<EmployeeFilters>({
    activeOnly: false,
    verifiedOnly: false,
    gender: "",
    department: "",
    dateJoined: null,
    sortBy: "",
    search: "",
  });

  const handleFilterChange = useCallback(
    (newFilters: Partial<EmployeeFilters>) => {
      setFilters((prev) => ({ ...prev, ...newFilters }));
    },
    []
  );

  if (!companyInfo) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary" />
          <p className="text-muted-foreground">Chargement des données...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h1 className="text-2xl font-bold">Gestion des employés</h1>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" className="gap-2">
            <Upload className="h-4 w-4" />
            Importer
          </Button>
          <Button variant="outline" className="gap-2">
            <Download className="h-4 w-4" />
            Exporter
          </Button>
        </div>
      </div>

      <EmployeeFilters filters={filters} onFilterChange={handleFilterChange} />
      <EmployeeTable filters={filters} companyId={companyInfo.CompanyId} />
    </div>
  );
}
