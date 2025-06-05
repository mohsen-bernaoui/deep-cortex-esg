"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Building, Users, Eye } from "lucide-react"
import { useState } from "react"

interface EmployeeCompanyMatrixProps {
  employeeData: { total: number; active: number; data?: any[] }
  companyData: { total: number; verified: number; data?: any[] }
}

export function EmployeeCompanyMatrix({ employeeData, companyData }: EmployeeCompanyMatrixProps) {
  const [selectedCompany, setSelectedCompany] = useState<any>(null)

  if (!employeeData.data || !companyData.data) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Matrice Employés-Entreprises</CardTitle>
          <CardDescription>Aucune donnée disponible</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[300px] flex items-center justify-center text-muted-foreground">Données insuffisantes</div>
        </CardContent>
      </Card>
    )
  }

  // Analyser la répartition des employés par entreprise
  const companyEmployeeMap = companyData.data
    .map((company: any) => {
      const employees = employeeData.data?.filter((emp: any) => emp.Employee.CompanyId === company._id) || []

      const activeEmployees = employees.filter((emp: any) => emp.Employee.Active)

      return {
        company,
        totalEmployees: employees.length,
        activeEmployees: activeEmployees.length,
        employees: employees,
      }
    })
    .sort((a, b) => b.totalEmployees - a.totalEmployees)

  const totalEmployeesInCompanies = companyEmployeeMap.reduce((sum, item) => sum + item.totalEmployees, 0)

  return (
    <Card>
      <CardHeader>
        <CardTitle>Matrice Employés-Entreprises</CardTitle>
        <CardDescription>
          Répartition des {employeeData.total} employés dans {companyData.total} entreprises
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Statistiques générales */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold">{companyData.total}</div>
              <div className="text-sm text-muted-foreground">Entreprises totales</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">{employeeData.total}</div>
              <div className="text-sm text-muted-foreground">Employés totaux</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">
                {companyData.total > 0 ? (employeeData.total / companyData.total).toFixed(1) : 0}
              </div>
              <div className="text-sm text-muted-foreground">Employés/Entreprise</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">
                {companyEmployeeMap.filter((item) => item.totalEmployees > 0).length}
              </div>
              <div className="text-sm text-muted-foreground">Entreprises avec employés</div>
            </div>
          </div>

          {/* Tableau des entreprises */}
          <div className="border rounded-lg">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Entreprise</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead className="text-center">Employés Totaux</TableHead>
                  <TableHead className="text-center">Employés Actifs</TableHead>
                  <TableHead className="text-center">Taux d'Activité</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {companyEmployeeMap.slice(0, 10).map((item, index) => {
                  const activityRate =
                    item.totalEmployees > 0 ? ((item.activeEmployees / item.totalEmployees) * 100).toFixed(1) : "0"

                  return (
                    <TableRow key={index}>
                      <TableCell className="font-medium">
                        <div className="flex items-center space-x-2">
                          <Building className="h-4 w-4 text-muted-foreground" />
                          <span>{item.company.CompanyInformation?.CompanyName || "Sans nom"}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{item.company.CompanyInformation?.CompanyType || "Non défini"}</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={item.company.Verified ? "default" : "secondary"}>
                          {item.company.Verified ? "Vérifiée" : "En attente"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-center">
                        <div className="flex items-center justify-center space-x-1">
                          <Users className="h-4 w-4 text-muted-foreground" />
                          <span className="font-bold">{item.totalEmployees}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-center">
                        <span className="font-bold text-green-600">{item.activeEmployees}</span>
                      </TableCell>
                      <TableCell className="text-center">
                        <Badge
                          variant={
                            Number(activityRate) > 80
                              ? "default"
                              : Number(activityRate) > 50
                                ? "secondary"
                                : "destructive"
                          }
                        >
                          {activityRate}%
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="outline" size="sm" onClick={() => setSelectedCompany(item)}>
                              <Eye className="h-4 w-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-4xl">
                            <DialogHeader>
                              <DialogTitle>Détails des Employés</DialogTitle>
                              <DialogDescription>
                                Employés de {item.company.CompanyInformation?.CompanyName}
                              </DialogDescription>
                            </DialogHeader>
                            {selectedCompany && (
                              <div className="space-y-4">
                                <div className="grid grid-cols-3 gap-4">
                                  <div className="text-center">
                                    <div className="text-2xl font-bold">{selectedCompany.totalEmployees}</div>
                                    <div className="text-sm text-muted-foreground">Total</div>
                                  </div>
                                  <div className="text-center">
                                    <div className="text-2xl font-bold text-green-600">
                                      {selectedCompany.activeEmployees}
                                    </div>
                                    <div className="text-sm text-muted-foreground">Actifs</div>
                                  </div>
                                  <div className="text-center">
                                    <div className="text-2xl font-bold text-red-600">
                                      {selectedCompany.totalEmployees - selectedCompany.activeEmployees}
                                    </div>
                                    <div className="text-sm text-muted-foreground">Inactifs</div>
                                  </div>
                                </div>

                                {selectedCompany.employees.length > 0 && (
                                  <Table>
                                    <TableHeader>
                                      <TableRow>
                                        <TableHead>Nom</TableHead>
                                        <TableHead>Email</TableHead>
                                        <TableHead>Poste</TableHead>
                                        <TableHead>Statut</TableHead>
                                      </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                      {selectedCompany.employees.map((emp: any, empIndex: number) => (
                                        <TableRow key={empIndex}>
                                          <TableCell>
                                            {emp.UserInformation
                                              ? `${emp.UserInformation.Firstname} ${emp.UserInformation.Lastname}`
                                              : "Non renseigné"}
                                          </TableCell>
                                          <TableCell>{emp.User.Email}</TableCell>
                                          <TableCell>{emp.Employee.Occupation || "Non défini"}</TableCell>
                                          <TableCell>
                                            <Badge variant={emp.Employee.Active ? "default" : "destructive"}>
                                              {emp.Employee.Active ? "Actif" : "Inactif"}
                                            </Badge>
                                          </TableCell>
                                        </TableRow>
                                      ))}
                                    </TableBody>
                                  </Table>
                                )}
                              </div>
                            )}
                          </DialogContent>
                        </Dialog>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
