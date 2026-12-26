import { useState, useEffect } from "react";
import { useCompanySelection } from "@/Hooks/Utility/use-Company-Selection";

import { useViewCompanyEmployees } from "@/Hooks/Service/Owner/Use-Employee";
import { useAppSelector } from "@/Redux/Store";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Users,
  Shield,
  ShieldAlert,
  ShieldCheck,
  UserCog,
  Save,
  AlertTriangle,
} from "lucide-react";
import { useToast } from "@/Hooks/Ui/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  useGetPermissions,
  useGetUserPermissions,
  useUpdateUserPermission,
} from "@/Hooks/Service/Owner/Use-Permissions";

export default function PermissionsManagement() {
  const { selectedCompanyId } = useCompanySelection();
  const { toast } = useToast();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Fetch permissions and user permissions
  const { isLoading: isPermissionsLoading } = useGetPermissions(selectedCompanyId);
  const { isLoading: isUserPermissionsLoading } =
    useGetUserPermissions(selectedCompanyId);
  const { isLoading: isEmployeesLoading } = useViewCompanyEmployees(
    selectedCompanyId as string
  );

  // Get data from Redux store
  const { permissions } = useAppSelector((state) => state.Permissions);
  const { userPermissions } = useAppSelector((state) => state.Permissions);
  const { employees } = useAppSelector((state) => state.Employee);

  // Local state for tracking permission changes
  const [localUserPermissions, setLocalUserPermissions] = useState<
    Record<string, string[]>
  >({});

  // Initialize local permissions from Redux when data is loaded
  useEffect(() => {
    if (userPermissions.length > 0) {
      const permMap: Record<string, string[]> = {};
      userPermissions.forEach((up) => {
        permMap[up.userId] = [...up.permissions];
      });
      setLocalUserPermissions(permMap);
    }
  }, [userPermissions]);

  const { mutate: updatePermissions } = useUpdateUserPermission();

  const handleOpenDialog = (user: any) => {
    setSelectedUser(user);
    setDialogOpen(true);
  };

  const handlePermissionChange = (
    userId: string,
    permissionId: string,
    checked: boolean
  ) => {
    setLocalUserPermissions((prev) => {
      const userPerms = prev[userId] || [];

      if (checked) {
        // Add permission if not already present
        if (!userPerms.includes(permissionId)) {
          return {
            ...prev,
            [userId]: [...userPerms, permissionId],
          };
        }
      } else {
        // Remove permission
        return {
          ...prev,
          [userId]: userPerms.filter((p) => p !== permissionId),
        };
      }

      return prev;
    });
  };

  const hasPermission = (userId: string, permissionId: string) => {
    const userPerms = localUserPermissions[userId] || [];
    return userPerms.includes(permissionId);
  };

  const getPermissionCount = (userId: string) => {
    const userPerms = localUserPermissions[userId] || [];
    return userPerms.length;
  };

  const getPermissionLevel = (userId: string) => {
    const count = getPermissionCount(userId);

    if (count >= 10) {
      return (
        <Badge
          variant="outline"
          className="bg-purple-50 text-purple-700 border-purple-200"
        >
          Administrateur
        </Badge>
      );
    } else if (count >= 6) {
      return (
        <Badge
          variant="outline"
          className="bg-blue-50 text-blue-700 border-blue-200"
        >
          Gestionnaire
        </Badge>
      );
    } else if (count >= 3) {
      return (
        <Badge
          variant="outline"
          className="bg-green-50 text-green-700 border-green-200"
        >
          Utilisateur
        </Badge>
      );
    } else {
      return (
        <Badge
          variant="outline"
          className="bg-gray-50 text-gray-700 border-gray-200"
        >
          Limité
        </Badge>
      );
    }
  };

  const savePermissions = () => {
    if (!selectedUser || !selectedCompanyId) return;

    setIsSubmitting(true);

    updatePermissions(
      {
        userId: selectedUser.UserId,
        companyId: selectedCompanyId,
        permissions: localUserPermissions[selectedUser.UserId] || [],
      },
      {
        onSuccess: () => {
          setIsSubmitting(false);
          setDialogOpen(false);

          toast({
            title: "Permissions mises à jour",
            description: `Les permissions de ${selectedUser.Firstname} ${selectedUser.Lastname} ont été mises à jour avec succès.`,
            variant: "default",
          });
        },
        onError: () => {
          setIsSubmitting(false);

          toast({
            title: "Erreur",
            description: "Impossible de mettre à jour les permissions.",
            variant: "destructive",
          });
        },
      }
    );
  };

  const isLoading =
    isPermissionsLoading || isUserPermissionsLoading || isEmployeesLoading;

  if (isLoading) {
    return <PermissionsManagementSkeleton />;
  }

  return (
    <div className="container mx-auto py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">
          Gestion des permissions
        </h1>
        <p className="text-muted-foreground mt-1">
          Gérez les permissions et les accès des employés à différentes
          fonctionnalités
        </p>
      </div>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Permissions des employés</CardTitle>
          <CardDescription>
            Définissez les permissions pour chaque employé de votre entreprise
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Employé</TableHead>
                <TableHead>Poste</TableHead>
                <TableHead>Niveau d'accès</TableHead>
                <TableHead>Permissions</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {employees.map((employee) => (
                <TableRow key={employee._id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage
                          src={`https://api.dicebear.com/6.x/initials/svg?seed=${
                            employee.Firstname?.[0] || ""
                          }${
                            employee.Lastname?.[0] || ""
                          }&backgroundColor=00C000&radius=20`}
                          alt={`${employee.Firstname || ""} ${
                            employee.Lastname || ""
                          }`}
                        />
                        <AvatarFallback>
                          {employee.Firstname?.[0] || ""}
                          {employee.Lastname?.[0] || ""}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">
                          {employee.Firstname} {employee.Lastname}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {employee.CompanyEmail}
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{employee.Occupation}</TableCell>
                  <TableCell>{getPermissionLevel(employee.UserId)}</TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      <span className="font-medium">
                        {getPermissionCount(employee.UserId)}
                      </span>
                      <span className="text-muted-foreground ml-1">
                        / {permissions.length}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-1.5 mt-1">
                      <div
                        className="bg-green-500 h-1.5 rounded-full"
                        style={{
                          width: `${
                            (getPermissionCount(employee.UserId) /
                              permissions.length) *
                            100
                          }%`,
                        }}
                      ></div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleOpenDialog(employee)}
                    >
                      <UserCog className="h-4 w-4 mr-1" />
                      Gérer
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>
              Gérer les permissions - {selectedUser?.Firstname}{" "}
              {selectedUser?.Lastname}
            </DialogTitle>
            <DialogDescription>
              Définissez les permissions auxquelles cet employé aura accès
            </DialogDescription>
          </DialogHeader>

          {selectedUser && (
            <div className="py-2">
              <div className="flex items-center gap-4 p-4 border rounded-lg mb-4">
                <Avatar className="h-12 w-12">
                  <AvatarImage
                    src={`https://api.dicebear.com/6.x/initials/svg?seed=${
                      selectedUser.Firstname?.[0] || ""
                    }${
                      selectedUser.Lastname?.[0] || ""
                    }&backgroundColor=00C000&radius=20`}
                    alt={`${selectedUser.Firstname || ""} ${
                      selectedUser.Lastname || ""
                    }`}
                  />
                  <AvatarFallback>
                    {selectedUser.Firstname?.[0] || ""}
                    {selectedUser.Lastname?.[0] || ""}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium text-lg">
                    {selectedUser.Firstname} {selectedUser.Lastname}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {selectedUser.CompanyEmail}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {selectedUser.Occupation}
                  </p>
                </div>
                <div className="ml-auto">
                  {getPermissionLevel(selectedUser.UserId)}
                </div>
              </div>

              <Tabs defaultValue="employee" className="w-full">
                <TabsList className="mb-4">
                  <TabsTrigger value="employee" className="flex items-center">
                    <Users className="mr-2 h-4 w-4" />
                    Employés
                  </TabsTrigger>
                  <TabsTrigger value="document" className="flex items-center">
                    <Shield className="mr-2 h-4 w-4" />
                    Documents
                  </TabsTrigger>
                  <TabsTrigger value="finance" className="flex items-center">
                    <ShieldAlert className="mr-2 h-4 w-4" />
                    Finances
                  </TabsTrigger>
                  <TabsTrigger value="settings" className="flex items-center">
                    <ShieldCheck className="mr-2 h-4 w-4" />
                    Paramètres
                  </TabsTrigger>
                </TabsList>

                {["employee", "document", "finance", "settings"].map(
                  (category) => (
                    <TabsContent key={category} value={category}>
                      <div className="space-y-4">
                        {permissions
                          .filter((perm) => perm.category === category)
                          .map((permission) => (
                            <div
                              key={permission.id}
                              className="flex items-start space-x-3 p-3 border rounded-md"
                            >
                              <Checkbox
                                id={`${selectedUser.UserId}-${permission.id}`}
                                checked={hasPermission(
                                  selectedUser.UserId,
                                  permission.id
                                )}
                                onCheckedChange={(checked) =>
                                  handlePermissionChange(
                                    selectedUser.UserId,
                                    permission.id,
                                    checked as boolean
                                  )
                                }
                              />
                              <div className="grid gap-1.5">
                                <label
                                  htmlFor={`${selectedUser.UserId}-${permission.id}`}
                                  className="font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                >
                                  {permission.name}
                                </label>
                                <p className="text-sm text-muted-foreground">
                                  {permission.description}
                                </p>
                              </div>
                            </div>
                          ))}
                      </div>
                    </TabsContent>
                  )
                )}
              </Tabs>

              <div className="flex items-center p-4 bg-yellow-50 rounded-md mt-4">
                <AlertTriangle className="h-5 w-5 text-yellow-500 mr-2" />
                <p className="text-sm text-yellow-700">
                  Attention : L'attribution de certaines permissions peut donner
                  à l'employé un accès à des informations sensibles.
                  Assurez-vous de n'accorder que les permissions nécessaires.
                </p>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>
              Annuler
            </Button>
            <Button onClick={savePermissions} disabled={isSubmitting}>
              {isSubmitting ? (
                <>Enregistrement...</>
              ) : (
                <>
                  <Save className="h-4 w-4 mr-2" />
                  Enregistrer les permissions
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function PermissionsManagementSkeleton() {
  return (
    <div className="container mx-auto py-8">
      <div className="mb-8">
        <Skeleton className="h-8 w-64 mb-2" />
        <Skeleton className="h-4 w-96" />
      </div>

      <Card className="mb-6">
        <CardHeader>
          <Skeleton className="h-6 w-48 mb-2" />
          <Skeleton className="h-4 w-72" />
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Skeleton className="h-10 w-full" />
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-16 w-full" />
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
