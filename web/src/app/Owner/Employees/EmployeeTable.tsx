import { useState, useMemo } from "react";
import {
  Trash2,
  UserCheck,
  UserX,
  Briefcase,
  Mail,
  User,
  Phone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import DeleteConfirmationModal from "./delete-confirmation-modal";
import {
  useViewCompanyEmployees,
  useRemoveEmployee,
} from "@/Hooks/Service/Owner/Use-Employee";
import type { EmployeeFilters } from "./employees";
import type { Employee } from "@/Types/Company/Roles/Employee";
import { UserInformation } from "@/Types/User/UserInformation";
import { useAppSelector } from "@/Redux/Store";

interface EmployeeTableProps {
  filters: EmployeeFilters;
  companyId: string;
}

interface CombinedEmployee extends Employee {
  userInfo: UserInformation;
}

export default function EmployeeTable({
  filters,
  companyId,
}: EmployeeTableProps) {
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const OwnerId = useAppSelector((state) => state.Owner.owner?._id);
  const [employeeToDelete, setEmployeeToDelete] =
    useState<CombinedEmployee | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const { data, isLoading, error } = useViewCompanyEmployees(companyId);

  const { mutate: kickUser } = useRemoveEmployee();

  const employees = useMemo(() => {
    return (
      data?.validEmployeeDetails.map((item: any) => ({
        ...item.employee,
        userInfo: item.userInfo,
      })) || []
    );
  }, [data]);

  const filteredEmployees = useMemo(() => {
    return employees.filter((employee: CombinedEmployee) => {
      const isActive = filters.activeOnly ? employee.userInfo.Active : true;
      const genderMatch = filters.gender
        ? employee.userInfo.Gender === filters.gender
        : true;
      const matchesSearch =
        !filters.search ||
        `${employee.userInfo.Firstname} ${employee.userInfo.Lastname}`
          .toLowerCase()
          .includes(filters.search.toLowerCase()) ||
        employee.userInfo.Email?.toLowerCase().includes(
          filters.search.toLowerCase()
        ) ||
        employee.Occupation.toLowerCase().includes(
          filters.search.toLowerCase()
        );

      return isActive && genderMatch && matchesSearch;
    });
  }, [employees, filters]);

  const sortedEmployees = useMemo(() => {
    if (!filters.sortBy) return filteredEmployees;

    return [...filteredEmployees].sort((a, b) => {
      switch (filters.sortBy) {
        case "name_asc":
          return `${a.userInfo.Firstname} ${a.userInfo.Lastname}`.localeCompare(
            `${b.userInfo.Firstname} ${b.userInfo.Lastname}`
          );
        case "name_desc":
          return `${b.userInfo.Firstname} ${b.userInfo.Lastname}`.localeCompare(
            `${a.userInfo.Firstname} ${a.userInfo.Lastname}`
          );
        case "date_asc":
          return (
            new Date(a.DateOfEmployment).getTime() -
            new Date(b.DateOfEmployment).getTime()
          );
        case "date_desc":
          return (
            new Date(b.DateOfEmployment).getTime() -
            new Date(a.DateOfEmployment).getTime()
          );
        default:
          return 0;
      }
    });
  }, [filteredEmployees, filters.sortBy]);

  // Pagination
  const totalPages = Math.ceil(sortedEmployees.length / itemsPerPage);
  const paginatedEmployees = sortedEmployees.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleDeleteClick = (employee: CombinedEmployee) => {
    setEmployeeToDelete(employee);
    setDeleteModalOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (!employeeToDelete) return;

    kickUser({
      ownerId: OwnerId as string,
      userId: employeeToDelete.UserId,
      companyId: companyId,
    });
    setDeleteModalOpen(false);
    setEmployeeToDelete(null);
  };

  if (isLoading) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="space-y-4">
            {Array(5)
              .fill(0)
              .map((_, i) => (
                <Skeleton key={i} className="h-8 w-full" />
              ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card>
        <CardContent className="p-6 text-center">
          <div className="flex flex-col items-center justify-center py-10 space-y-4">
            <div className="rounded-full bg-destructive/10 p-3">
              <UserX className="h-6 w-6 text-destructive" />
            </div>
            <h3 className="text-lg font-medium">Erreur de chargement</h3>
            <p className="text-sm text-muted-foreground max-w-md">
              Une erreur s'est produite lors du chargement des données des
              employés. Veuillez réessayer plus tard.
            </p>
            <Button variant="outline">Réessayer</Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      <Card className="border shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-xl">Liste des employés</CardTitle>
          <CardDescription>
            {filteredEmployees.length} employé
            {filteredEmployees.length !== 1 ? "s" : ""} trouvé
            {filteredEmployees.length !== 1 ? "s" : ""}
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          {filteredEmployees.length > 0 ? (
            <>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nom</TableHead>
                    <TableHead>Poste</TableHead>
                    <TableHead className="hidden md:table-cell">
                      Email
                    </TableHead>
                    <TableHead className="hidden md:table-cell">
                      Téléphone
                    </TableHead>
                    <TableHead className="hidden md:table-cell">
                      Statut
                    </TableHead>
                    <TableHead className="hidden md:table-cell">
                      Genre
                    </TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paginatedEmployees.map((employee) => (
                    <TableRow key={employee._id} className="group">
                      <TableCell>
                        <div className="font-medium">
                          {employee.userInfo.Firstname}{" "}
                          {employee.userInfo.Lastname}
                        </div>
                        <div className="text-xs text-muted-foreground md:hidden">
                          {employee.userInfo.Email}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Briefcase className="h-3 w-3 text-muted-foreground" />
                          {employee.Occupation}
                        </div>
                      </TableCell>
                      <TableCell className="hidden md:table-cell">
                        <div className="flex items-center gap-2">
                          <Mail className="h-3 w-3 text-muted-foreground" />
                          {employee.CompanyEmail}
                        </div>
                      </TableCell>
                      <TableCell className="hidden md:table-cell">
                        <div className="flex items-center gap-2">
                          <Phone className="h-3 w-3 text-muted-foreground" />
                          {employee.userInfo.PhoneNumber}
                        </div>
                      </TableCell>
                      <TableCell className="hidden md:table-cell">
                        {employee.userInfo.Active ? (
                          <Badge
                            variant="success"
                            className="bg-green-100 text-green-800 hover:bg-green-100"
                          >
                            <UserCheck className="mr-1 h-3 w-3" />
                            Actif
                          </Badge>
                        ) : (
                          <Badge
                            variant="outline"
                            className="text-muted-foreground"
                          >
                            <UserX className="mr-1 h-3 w-3" />
                            Inactif
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell className="hidden md:table-cell">
                        <div className="flex items-center gap-2">
                          <User className="h-3 w-3 text-muted-foreground" />
                          {employee.userInfo.Gender === "Male"
                            ? "Homme"
                            : employee.userInfo.Gender === "Female"
                            ? "Femme"
                            : "Autre"}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-destructive group-hover:opacity-100 transition-opacity"
                            onClick={() => handleDeleteClick(employee)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>

              {totalPages > 1 && (
                <div className="flex items-center justify-between px-4 py-4 border-t">
                  <div className="text-sm text-muted-foreground">
                    Page {currentPage} sur {totalPages}
                  </div>
                  <div className="flex gap-1">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        setCurrentPage((prev) => Math.max(prev - 1, 1))
                      }
                      disabled={currentPage === 1}
                    >
                      Précédent
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                      }
                      disabled={currentPage === totalPages}
                    >
                      Suivant
                    </Button>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="flex flex-col items-center justify-center py-10 space-y-4">
              <div className="rounded-full bg-primary/10 p-3">
                <UserX className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-medium">Aucun employé trouvé</h3>
              <p className="text-sm text-muted-foreground max-w-md text-center">
                Aucun employé ne correspond à vos critères de recherche. Essayez
                de modifier vos filtres.
              </p>
              <Button
                variant="outline"
                onClick={() =>
                  setFilters({
                    activeOnly: false,
                    gender: "",
                    sortBy: "",
                    search: "",
                  })
                }
              >
                Réinitialiser les filtres
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {employeeToDelete && (
        <DeleteConfirmationModal
          isOpen={deleteModalOpen}
          onClose={() => setDeleteModalOpen(false)}
          onConfirm={handleDeleteConfirm}
          employeeName={`${employeeToDelete.userInfo.Firstname} ${employeeToDelete.userInfo.Lastname}`}
        />
      )}
    </>
  );
}
