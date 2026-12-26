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
import { EmployeesTable } from "./employees-table";
import { EmployeePromoteModal } from "./employee-promote-modal";
import { useGetAllEmployees } from "@/Hooks/Service/Super Admin/Use-Employee";

export default function EmployeesManagement() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isPromoteModalOpen, setIsPromoteModalOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  const { data: employeesData, isLoading } = useGetAllEmployees({
    page,
    limit: 10,
  });

  return (
    <div className="flex flex-1 flex-col gap-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Gestion des Employés
          </h1>
          <p className="text-muted-foreground">
            Gérez les employés et leurs promotions
          </p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Employés</CardTitle>
          <CardDescription>
            Liste de tous les employés actifs dans les entreprises
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-2 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Rechercher un employé..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8"
              />
            </div>
          </div>
          <EmployeesTable
            data={employeesData?.data || []}
            isLoading={isLoading}
            page={page}
            totalPages={employeesData?.totalPages || 1}
            onPageChange={setPage}
            onPromote={(employeeId) => {
              setSelectedEmployee(employeeId);
              setIsPromoteModalOpen(true);
            }}
          />
        </CardContent>
      </Card>

      <EmployeePromoteModal
        open={isPromoteModalOpen}
        onOpenChange={setIsPromoteModalOpen}
        employeeId={selectedEmployee}
      />
    </div>
  );
}
