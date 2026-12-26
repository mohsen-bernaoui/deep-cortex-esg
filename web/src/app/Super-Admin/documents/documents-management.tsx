"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { DocumentsTable } from "./documents-table";
import { DocumentsFilter } from "./documents-filter";
import { useGetAllDocuments } from "@/Hooks/Service/Super Admin/Use-Company-Documents";

export default function DocumentsManagement() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({
    validated: undefined as boolean | undefined,
    category: "",
    active: undefined as boolean | undefined,
  });
  const [page, setPage] = useState(1);

  const { data: documentsData, isLoading } = useGetAllDocuments({
    validated: filters.validated,
    category: filters.category || undefined,
    active: filters.active,
    page,
    limit: 10,
  });

  return (
    <div className="flex flex-1 flex-col gap-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Gestion des Documents
          </h1>
          <p className="text-muted-foreground">
            Validez et gérez les documents soumis par les entreprises
          </p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Documents</CardTitle>
          <CardDescription>
            Liste de tous les documents en attente de validation
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-2 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Rechercher un document..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8"
              />
            </div>
            <DocumentsFilter filters={filters} onFiltersChange={setFilters} />
          </div>
          <DocumentsTable
            data={documentsData?.data || []}
            isLoading={isLoading}
            page={page}
            totalPages={documentsData?.totalPages || 1}
            onPageChange={setPage}
          />
        </CardContent>
      </Card>
    </div>
  );
}
