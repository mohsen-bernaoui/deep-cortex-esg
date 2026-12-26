"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MoreHorizontal, Eye, TrendingUp, Archive, Trash2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { EmployeesTableSkeleton } from "./employees-table-skeleton";
import { format } from "date-fns";
import { fr } from "date-fns/locale";

interface Employee {
  Employee: {
    _id: string;
    Occupation: string;
    CompanyEmail: string;
    Active: boolean;
    DateOfEmployment: string;
  };
  User: {
    _id: string;
    Email: string;
    Role: string;
  };
  UserInformation: {
    Firstname: string;
    Lastname: string;
    PhoneNumber: string;
  };
  Company: {
    _id: string;
  };
  CompanyInformation: {
    CompanyName: string;
  };
}

interface EmployeesTableProps {
  data: Employee[];
  isLoading: boolean;
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onPromote: (employeeId: string) => void;
}

export function EmployeesTable({
  data,
  isLoading,
  page,
  totalPages,
  onPageChange,
  onPromote,
}: EmployeesTableProps) {
  if (isLoading) {
    return <EmployeesTableSkeleton />;
  }

  return (
    <div className="space-y-4">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Nom</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Entreprise</TableHead>
            <TableHead>Poste</TableHead>
            <TableHead>Statut</TableHead>
            <TableHead>Date d'Embauche</TableHead>
            <TableHead className="w-[70px]">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((employee) => (
            <TableRow key={employee.Employee._id}>
              <TableCell className="font-medium">
                {`${employee.UserInformation.Firstname} ${employee.UserInformation.Lastname}`}
              </TableCell>
              <TableCell>{employee.User.Email}</TableCell>
              <TableCell>{employee.CompanyInformation.CompanyName}</TableCell>
              <TableCell>{employee.Employee.Occupation}</TableCell>
              <TableCell>
                <Badge
                  variant={employee.Employee.Active ? "default" : "secondary"}
                >
                  {employee.Employee.Active ? "Actif" : "Inactif"}
                </Badge>
              </TableCell>
              <TableCell>
                {format(
                  new Date(employee.Employee.DateOfEmployment),
                  "dd/MM/yyyy",
                  { locale: fr }
                )}
              </TableCell>
              <TableCell>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-8 w-8 p-0">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>
                      <Eye className="mr-2 h-4 w-4" />
                      Voir Détails
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => onPromote(employee.Employee._id)}
                    >
                      <TrendingUp className="mr-2 h-4 w-4" />
                      Promouvoir
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Archive className="mr-2 h-4 w-4" />
                      {employee.Employee.Active ? "Archiver" : "Restaurer"}
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive">
                      <Trash2 className="mr-2 h-4 w-4" />
                      Supprimer
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Page {page} sur {totalPages}
          </p>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange(page - 1)}
              disabled={page <= 1}
            >
              Précédent
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange(page + 1)}
              disabled={page >= totalPages}
            >
              Suivant
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
