"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Eye, Filter, Download } from "lucide-react"
import { format } from "date-fns"
import { fr } from "date-fns/locale"

interface DetailedDataTableProps {
  data: {
    users: { total: number; active: number; data?: any[] }
    companies: { total: number; verified: number; data?: any[] }
    documents: { total: number; validated: number; data?: any[] }
    employees: { total: number; active: number; data?: any[] }
  }
}

export function DetailedDataTable({ data }: DetailedDataTableProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedUser, setSelectedUser] = useState<any>(null)
  const [selectedCompany, setSelectedCompany] = useState<any>(null)

  const filteredUsers =
    data.users.data?.filter(
      (user: any) =>
        user.UserInformation?.Firstname?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.UserInformation?.Lastname?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.User?.Email?.toLowerCase().includes(searchTerm.toLowerCase()),
    ) || []

  const filteredCompanies =
    data.companies.data?.filter(
      (company: any) =>
        company.CompanyInformation?.CompanyName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        company.CompanyInformation?.CompanyEmail?.toLowerCase().includes(searchTerm.toLowerCase()),
    ) || []

  return (
    <Card>
      <CardHeader>
        <CardTitle>Données Détaillées</CardTitle>
        <CardDescription>Tableaux interactifs avec détails complets</CardDescription>
        <div className="flex items-center space-x-2">
          <div className="relative flex-1">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Rechercher..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-8"
            />
          </div>
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            Filtrer
          </Button>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Exporter
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="users" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="users">Utilisateurs ({data.users.total})</TabsTrigger>
            <TabsTrigger value="companies">Entreprises ({data.companies.total})</TabsTrigger>
            <TabsTrigger value="documents">Documents ({data.documents.total})</TabsTrigger>
            <TabsTrigger value="employees">Employés ({data.employees.total})</TabsTrigger>
          </TabsList>

          <TabsContent value="users">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nom</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Rôle</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead>Dernière Connexion</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.slice(0, 10).map((user: any) => (
                  <TableRow key={user.User._id}>
                    <TableCell>
                      {user.UserInformation
                        ? `${user.UserInformation.Firstname} ${user.UserInformation.Lastname}`
                        : "Non renseigné"}
                    </TableCell>
                    <TableCell>{user.User.Email}</TableCell>
                    <TableCell>
                      <Badge variant={user.User.Role === "superadmin" ? "default" : "secondary"}>
                        {user.User.Role}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={user.User.Active ? "default" : "destructive"}>
                        {user.User.Active ? "Actif" : "Inactif"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {user.User.LastLogin
                        ? format(new Date(user.User.LastLogin), "dd/MM/yyyy HH:mm", { locale: fr })
                        : "Jamais"}
                    </TableCell>
                    <TableCell>
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="sm" onClick={() => setSelectedUser(user)}>
                            <Eye className="h-4 w-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl">
                          <DialogHeader>
                            <DialogTitle>Détails de l'Utilisateur</DialogTitle>
                            <DialogDescription>Informations complètes de l'utilisateur</DialogDescription>
                          </DialogHeader>
                          {selectedUser && (
                            <div className="grid gap-4">
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <h4 className="font-semibold">Informations Personnelles</h4>
                                  <p>
                                    <strong>Nom:</strong> {selectedUser.UserInformation?.Firstname}{" "}
                                    {selectedUser.UserInformation?.Lastname}
                                  </p>
                                  <p>
                                    <strong>Email:</strong> {selectedUser.User.Email}
                                  </p>
                                  <p>
                                    <strong>Téléphone:</strong> {selectedUser.UserInformation?.PhoneNumber}
                                  </p>
                                  <p>
                                    <strong>Genre:</strong> {selectedUser.UserInformation?.Gender}
                                  </p>
                                </div>
                                <div>
                                  <h4 className="font-semibold">Informations Système</h4>
                                  <p>
                                    <strong>Rôle:</strong> {selectedUser.User.Role}
                                  </p>
                                  <p>
                                    <strong>Statut:</strong> {selectedUser.User.Active ? "Actif" : "Inactif"}
                                  </p>
                                  <p>
                                    <strong>Créé le:</strong>{" "}
                                    {format(new Date(selectedUser.User.createdAt), "dd/MM/yyyy", { locale: fr })}
                                  </p>
                                  <p>
                                    <strong>Dernière connexion:</strong>{" "}
                                    {selectedUser.User.LastLogin
                                      ? format(new Date(selectedUser.User.LastLogin), "dd/MM/yyyy HH:mm", {
                                          locale: fr,
                                        })
                                      : "Jamais"}
                                  </p>
                                </div>
                              </div>
                              {selectedUser.UserInformation?.Address && (
                                <div>
                                  <h4 className="font-semibold">Adresse</h4>
                                  <p>
                                    {selectedUser.UserInformation.Address.Street},{" "}
                                    {selectedUser.UserInformation.Address.City}
                                  </p>
                                  <p>
                                    {selectedUser.UserInformation.Address.State},{" "}
                                    {selectedUser.UserInformation.Address.Country}
                                  </p>
                                  <p>Code postal: {selectedUser.UserInformation.Address.ZipCode}</p>
                                </div>
                              )}
                            </div>
                          )}
                        </DialogContent>
                      </Dialog>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TabsContent>

          <TabsContent value="companies">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nom de l'Entreprise</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead>Employés</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCompanies.slice(0, 10).map((company: any) => (
                  <TableRow key={company._id}>
                    <TableCell>{company.CompanyInformation?.CompanyName}</TableCell>
                    <TableCell>{company.CompanyInformation?.CompanyEmail}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{company.CompanyInformation?.CompanyType}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={company.Verified ? "default" : "secondary"}>
                        {company.Verified ? "Vérifiée" : "En attente"}
                      </Badge>
                    </TableCell>
                    <TableCell>{company.Employees?.length || 0}</TableCell>
                    <TableCell>
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="sm" onClick={() => setSelectedCompany(company)}>
                            <Eye className="h-4 w-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-3xl">
                          <DialogHeader>
                            <DialogTitle>Détails de l'Entreprise</DialogTitle>
                            <DialogDescription>Informations complètes de l'entreprise</DialogDescription>
                          </DialogHeader>
                          {selectedCompany && (
                            <div className="grid gap-4">
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <h4 className="font-semibold">Informations Générales</h4>
                                  <p>
                                    <strong>Nom:</strong> {selectedCompany.CompanyInformation?.CompanyName}
                                  </p>
                                  <p>
                                    <strong>Email:</strong> {selectedCompany.CompanyInformation?.CompanyEmail}
                                  </p>
                                  <p>
                                    <strong>Téléphone:</strong> {selectedCompany.CompanyInformation?.CompanyPhone}
                                  </p>
                                  <p>
                                    <strong>Site web:</strong> {selectedCompany.CompanyInformation?.CompanyWebsite}
                                  </p>
                                  <p>
                                    <strong>Type:</strong> {selectedCompany.CompanyInformation?.CompanyType}
                                  </p>
                                </div>
                                <div>
                                  <h4 className="font-semibold">Statut et Métriques</h4>
                                  <p>
                                    <strong>Vérifiée:</strong> {selectedCompany.Verified ? "Oui" : "Non"}
                                  </p>
                                  <p>
                                    <strong>Active:</strong> {selectedCompany.Active ? "Oui" : "Non"}
                                  </p>
                                  <p>
                                    <strong>Propriétaires:</strong> {selectedCompany.Owners?.length || 0}
                                  </p>
                                  <p>
                                    <strong>Employés:</strong> {selectedCompany.Employees?.length || 0}
                                  </p>
                                  <p>
                                    <strong>Documents:</strong> {selectedCompany.OrganizationDocument?.length || 0}
                                  </p>
                                </div>
                              </div>
                              {selectedCompany.CompanyInformation?.CompanyDescription && (
                                <div>
                                  <h4 className="font-semibold">Description</h4>
                                  <p>{selectedCompany.CompanyInformation.CompanyDescription}</p>
                                </div>
                              )}
                              {selectedCompany.CompanyInformation?.CompanyAddress && (
                                <div>
                                  <h4 className="font-semibold">Adresse</h4>
                                  <p>{selectedCompany.CompanyInformation.CompanyAddress.CompanyStreet}</p>
                                  <p>
                                    {selectedCompany.CompanyInformation.CompanyAddress.CompanyCity},{" "}
                                    {selectedCompany.CompanyInformation.CompanyAddress.CompanyState}
                                  </p>
                                  <p>
                                    {selectedCompany.CompanyInformation.CompanyAddress.CompanyCountry} -{" "}
                                    {selectedCompany.CompanyInformation.CompanyAddress.CompanyZipCode}
                                  </p>
                                </div>
                              )}
                            </div>
                          )}
                        </DialogContent>
                      </Dialog>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TabsContent>

          <TabsContent value="documents">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Titre</TableHead>
                  <TableHead>Catégorie</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Taille</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead>Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.documents.data?.slice(0, 10).map((document: any) => (
                  <TableRow key={document._id}>
                    <TableCell>{document.Title}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{document.Category}</Badge>
                    </TableCell>
                    <TableCell>{document.Type}</TableCell>
                    <TableCell>{(document.Size / 1024).toFixed(1)} KB</TableCell>
                    <TableCell>
                      <Badge variant={document.Validated ? "default" : "secondary"}>
                        {document.Validated ? "Validé" : "En attente"}
                      </Badge>
                    </TableCell>
                    <TableCell>{format(new Date(document.createdAt), "dd/MM/yyyy", { locale: fr })}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TabsContent>

          <TabsContent value="employees">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nom</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Poste</TableHead>
                  <TableHead>Entreprise</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead>Date d'Embauche</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.employees.data?.slice(0, 10).map((employee: any) => (
                  <TableRow key={employee.Employee._id}>
                    <TableCell>
                      {employee.UserInformation
                        ? `${employee.UserInformation.Firstname} ${employee.UserInformation.Lastname}`
                        : "Non renseigné"}
                    </TableCell>
                    <TableCell>{employee.User.Email}</TableCell>
                    <TableCell>{employee.Employee.Occupation}</TableCell>
                    <TableCell>{employee.CompanyInformation?.CompanyName}</TableCell>
                    <TableCell>
                      <Badge variant={employee.Employee.Active ? "default" : "destructive"}>
                        {employee.Employee.Active ? "Actif" : "Inactif"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {format(new Date(employee.Employee.DateOfEmployment), "dd/MM/yyyy", { locale: fr })}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
