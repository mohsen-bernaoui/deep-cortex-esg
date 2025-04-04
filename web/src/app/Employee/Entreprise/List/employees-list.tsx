import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { UserInformation } from "@/Types/User/UserInformation";
import { Employee } from "@/Types/Company/Roles/Employee";

interface EmployeesListProps {
  employees: Array<{
    Employee: Employee;
    UserInformation: UserInformation;
  }>;
}

export default function EmployeesList({ employees }: EmployeesListProps) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredEmployees = employees.filter(
    (item) =>
      `${item.UserInformation.Firstname} ${item.UserInformation.Lastname}`
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      item.Employee.Occupation.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (!employees.length) {
    return (
      <Card>
        <CardContent className="p-6 text-center">
          <p className="text-muted-foreground">Aucun employé trouvé</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Search bar */}
      <div className="relative max-w-md">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-4 w-4 text-muted-foreground" />
        </div>
        <Input
          placeholder="Rechercher un employé..."
          className="pl-10 pr-4 py-2"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Employee cards */}
      <Card className="border rounded-lg shadow-sm">
        <CardContent className="p-6">
          {filteredEmployees.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredEmployees.map((item, index) => (
                <Card
                  key={index}
                  className="hover:shadow-md transition-shadow cursor-pointer"
                >
                  <CardContent className="p-4 flex items-start gap-4">
                    <Avatar className="h-12 w-12 border-2 border-primary/20">
                      <AvatarImage src="/placeholder.svg" alt="Avatar" />
                      <AvatarFallback className="bg-primary/10 font-medium">
                        {item.UserInformation.Firstname?.[0]}
                        {item.UserInformation.Lastname?.[0]}
                      </AvatarFallback>
                    </Avatar>

                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex justify-between items-start">
                        <h3 className="font-semibold truncate">
                          {item.UserInformation.Firstname}{" "}
                          {item.UserInformation.Lastname}
                        </h3>
                        <Badge
                          variant="outline"
                          className="ml-2 whitespace-nowrap text-xs"
                        >
                          {Math.floor(
                            (new Date().getTime() -
                              new Date(
                                item.Employee.DateOfEmployment
                              ).getTime()) /
                              (1000 * 60 * 60 * 24 * 30)
                          )}{" "}
                          mois
                        </Badge>
                      </div>

                      <p className="text-sm text-muted-foreground truncate">
                        {item.Employee.Occupation}
                      </p>

                      {item.Employee.CompanyEmail && (
                        <p className="text-xs text-primary truncate hover:underline">
                          {item.Employee.CompanyEmail}
                        </p>
                      )}

                      <p className="text-xs text-muted-foreground">
                        Depuis{" "}
                        {new Date(
                          item.Employee.DateOfEmployment
                        ).toLocaleDateString("fr-FR", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-muted-foreground">Aucun employé trouvé</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
