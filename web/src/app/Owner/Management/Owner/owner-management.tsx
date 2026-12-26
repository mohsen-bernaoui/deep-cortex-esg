import { useState } from "react";
import { useCompanySelection } from "@/Hooks/Utility/use-Company-Selection";
import { useAppSelector } from "@/Redux/Store";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  UserPlus,
  Users,
  Mail,
  LogOut,
  UserCog,
  AlertTriangle,
  X,
} from "lucide-react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import {
  useGetOwners,
  useRemoveOwner,
  useRequestOwnershipTransfer,
  useTransferOwnership,
} from "@/Hooks/Service/Owner/Use-Ownership";

export default function OwnerManagement() {
  const { selectedCompanyId, userId } = useCompanySelection();
  const { isLoading } = useGetOwners(selectedCompanyId);

  // Get data from Redux store
  const { owners } = useAppSelector((state) => state.Owner);
  // No invitations backend yet — keep as empty list to avoid crash
  const invitations: any[] = [];

  const [inviteDialogOpen, setInviteDialogOpen] = useState(false);
  const [transferDialogOpen, setTransferDialogOpen] = useState(false);
  const [removeDialogOpen, setRemoveDialogOpen] = useState(false);
  const [leaveDialogOpen, setLeaveDialogOpen] = useState(false);
  const [selectedOwner, setSelectedOwner] = useState<any | null>(null);

  const { mutate: transferOwnership, isLoading: isTransferring } =
    useTransferOwnership();
  const { mutate: removeOwner, isLoading: isRemoving } = useRemoveOwner();
  const { mutate: requestOwnershipTransfer, isLoading: isLeaving } =
    useRequestOwnershipTransfer();

  const handleTransferOwnership = () => {
    if (!selectedOwner || !selectedCompanyId) return;

    transferOwnership({
      oldOwnerId: userId,
      newOwnerId: selectedOwner.UserId,
      companyId: selectedCompanyId,
    });

    setTransferDialogOpen(false);
  };

  const handleRemoveOwner = () => {
    if (!selectedOwner || !selectedCompanyId) return;

    removeOwner({
      ownerIdToRemove: selectedOwner.UserId,
      companyId: selectedCompanyId,
      majorityVoteIds: [userId], // In a real app, this would be collected from multiple owners
    });

    setRemoveDialogOpen(false);
  };

  const handleLeaveCompany = () => {
    if (!selectedCompanyId) return;

    requestOwnershipTransfer({
      leavingOwnerId: userId,
      companyId: selectedCompanyId,
    });

    setLeaveDialogOpen(false);
  };

  const getInvitationStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return (
          <Badge
            variant="outline"
            className="bg-yellow-50 text-yellow-700 border-yellow-200"
          >
            En attente
          </Badge>
        );
      case "accepted":
        return (
          <Badge
            variant="outline"
            className="bg-green-50 text-green-700 border-green-200"
          >
            Acceptée
          </Badge>
        );
      case "rejected":
        return (
          <Badge
            variant="outline"
            className="bg-red-50 text-red-700 border-red-200"
          >
            Rejetée
          </Badge>
        );
      default:
        return <Badge variant="outline">Inconnu</Badge>;
    }
  };

  if (isLoading) {
    return <OwnerManagementSkeleton />;
  }

  return (
    <div className="container mx-auto py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Gestion des propriétaires
          </h1>
          <p className="text-muted-foreground mt-1">
            Gérez les propriétaires de votre entreprise et leurs permissions
          </p>
        </div>
        <div className="mt-4 md:mt-0 flex gap-2">
          <Button onClick={() => setInviteDialogOpen(true)}>
            <UserPlus className="mr-2 h-4 w-4" />
            Inviter un propriétaire
          </Button>
          <Button variant="outline" onClick={() => setLeaveDialogOpen(true)}>
            <LogOut className="mr-2 h-4 w-4" />
            Quitter l'entreprise
          </Button>
        </div>
      </div>

      <Tabs defaultValue="owners" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="owners" className="flex items-center">
            <Users className="mr-2 h-4 w-4" />
            Propriétaires
          </TabsTrigger>
          <TabsTrigger value="invitations" className="flex items-center">
            <Mail className="mr-2 h-4 w-4" />
            Invitations
          </TabsTrigger>
        </TabsList>

        <TabsContent value="owners">
          <Card>
            <CardHeader>
              <CardTitle>Propriétaires de l'entreprise</CardTitle>
              <CardDescription>
                Liste des propriétaires actuels et leurs permissions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Propriétaire</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Poste</TableHead>
                    <TableHead>Date d'entrée</TableHead>
                    <TableHead>Statut</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {owners.map((owner) => (
                    <TableRow key={owner._id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarImage
                              src={`https://api.dicebear.com/6.x/initials/svg?seed=${
                                owner.Firstname?.[0] || ""
                              }${
                                owner.Lastname?.[0] || ""
                              }&backgroundColor=00C000&radius=20`}
                              alt={`${owner.Firstname || ""} ${
                                owner.Lastname || ""
                              }`}
                            />
                            <AvatarFallback>
                              {owner.Firstname?.[0] || ""}
                              {owner.Lastname?.[0] || ""}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium">
                              {owner.Firstname} {owner.Lastname}
                              {owner.UserId === userId && " (Vous)"}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{owner.CompanyEmail}</TableCell>
                      <TableCell>{owner.Occupation}</TableCell>
                      <TableCell>
                        {owner.DateOfEmployment &&
                          format(
                            new Date(owner.DateOfEmployment),
                            "dd MMM yyyy",
                            { locale: fr }
                          )}
                      </TableCell>
                      <TableCell>
                        {owner.OwnerShip ? (
                          <Badge
                            variant="outline"
                            className="bg-purple-50 text-purple-700 border-purple-200"
                          >
                            Propriétaire principal
                          </Badge>
                        ) : (
                          <Badge
                            variant="outline"
                            className="bg-blue-50 text-blue-700 border-blue-200"
                          >
                            Co-propriétaire
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          {owner.UserId !== userId && (
                            <>
                              <Button
                                variant="outline"
                                size="sm"
                                className="bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100 hover:text-blue-800"
                                onClick={() => {
                                  setSelectedOwner(owner);
                                  setTransferDialogOpen(true);
                                }}
                              >
                                <UserCog className="h-4 w-4 mr-1" />
                                Transférer
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                className="bg-red-50 text-red-700 border-red-200 hover:bg-red-100 hover:text-red-800"
                                onClick={() => {
                                  setSelectedOwner(owner);
                                  setRemoveDialogOpen(true);
                                }}
                              >
                                <LogOut className="h-4 w-4 mr-1" />
                                Retirer
                              </Button>
                            </>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="invitations">
          <Card>
            <CardHeader>
              <CardTitle>Invitations</CardTitle>
              <CardDescription>
                Gérez les invitations envoyées aux nouveaux propriétaires
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Email</TableHead>
                    <TableHead>Date d'envoi</TableHead>
                    <TableHead>Statut</TableHead>
                    <TableHead>Date de réponse</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {invitations.map((invitation) => (
                    <TableRow key={invitation._id}>
                      <TableCell className="font-medium">
                        {invitation.email}
                      </TableCell>
                      <TableCell>
                        {format(new Date(invitation.sentAt), "dd MMM yyyy", {
                          locale: fr,
                        })}
                      </TableCell>
                      <TableCell>
                        {getInvitationStatusBadge(invitation.status)}
                      </TableCell>
                      <TableCell>
                        {invitation.acceptedAt &&
                          format(
                            new Date(invitation.acceptedAt),
                            "dd MMM yyyy",
                            { locale: fr }
                          )}
                        {invitation.rejectedAt &&
                          format(
                            new Date(invitation.rejectedAt),
                            "dd MMM yyyy",
                            { locale: fr }
                          )}
                        {!invitation.acceptedAt &&
                          !invitation.rejectedAt &&
                          "-"}
                      </TableCell>
                      <TableCell>
                        {invitation.status === "pending" && (
                          <div className="flex space-x-2">
                            <Button
                              variant="outline"
                              size="sm"
                              className="bg-red-50 text-red-700 border-red-200 hover:bg-red-100 hover:text-red-800"
                            >
                              <X className="h-4 w-4 mr-1" />
                              Annuler
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              className="bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100 hover:text-blue-800"
                            >
                              <Mail className="h-4 w-4 mr-1" />
                              Renvoyer
                            </Button>
                          </div>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Invite Owner Dialog */}
      <Dialog open={inviteDialogOpen} onOpenChange={setInviteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Inviter un nouveau propriétaire</DialogTitle>
            <DialogDescription>
              Envoyez une invitation à un nouvel utilisateur pour devenir
              propriétaire de l'entreprise.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-2">
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" placeholder="email@example.com" />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="role">Poste</Label>
              <Input id="role" placeholder="Directeur, Manager, etc." />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="message">Message personnalisé (optionnel)</Label>
              <Textarea
                id="message"
                placeholder="Ajoutez un message personnalisé à l'invitation..."
                rows={3}
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setInviteDialogOpen(false)}
            >
              Annuler
            </Button>
            <Button>
              <Mail className="mr-2 h-4 w-4" />
              Envoyer l'invitation
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Transfer Ownership Dialog */}
      <Dialog open={transferDialogOpen} onOpenChange={setTransferDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Transférer la propriété</DialogTitle>
            <DialogDescription>
              Vous êtes sur le point de transférer le statut de propriétaire
              principal à un autre utilisateur.
            </DialogDescription>
          </DialogHeader>

          {selectedOwner && (
            <div className="space-y-4 py-2">
              <div className="flex items-center gap-4 p-4 border rounded-lg">
                <Avatar className="h-12 w-12">
                  <AvatarImage
                    src={`https://api.dicebear.com/6.x/initials/svg?seed=${
                      selectedOwner.Firstname?.[0] || ""
                    }${
                      selectedOwner.Lastname?.[0] || ""
                    }&backgroundColor=00C000&radius=20`}
                    alt={`${selectedOwner.Firstname || ""} ${
                      selectedOwner.Lastname || ""
                    }`}
                  />
                  <AvatarFallback>
                    {selectedOwner.Firstname?.[0] || ""}
                    {selectedOwner.Lastname?.[0] || ""}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium text-lg">
                    {selectedOwner.Firstname} {selectedOwner.Lastname}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {selectedOwner.CompanyEmail}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {selectedOwner.Occupation}
                  </p>
                </div>
              </div>

              <div className="flex items-center p-4 bg-yellow-50 rounded-md">
                <AlertTriangle className="h-5 w-5 text-yellow-500 mr-2" />
                <p className="text-sm text-yellow-700">
                  Cette action transférera tous les droits de propriétaire
                  principal à cet utilisateur. Vous deviendrez co-propriétaire.
                </p>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setTransferDialogOpen(false)}
            >
              Annuler
            </Button>
            <Button
              variant="default"
              onClick={handleTransferOwnership}
              disabled={isTransferring}
            >
              {isTransferring
                ? "Transfert en cours..."
                : "Confirmer le transfert"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Remove Owner Dialog */}
      <Dialog open={removeDialogOpen} onOpenChange={setRemoveDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Retirer un propriétaire</DialogTitle>
            <DialogDescription>
              Vous êtes sur le point de retirer un utilisateur du statut de
              propriétaire.
            </DialogDescription>
          </DialogHeader>

          {selectedOwner && (
            <div className="space-y-4 py-2">
              <div className="flex items-center gap-4 p-4 border rounded-lg">
                <Avatar className="h-12 w-12">
                  <AvatarImage
                    src={`https://api.dicebear.com/6.x/initials/svg?seed=${
                      selectedOwner.Firstname?.[0] || ""
                    }${
                      selectedOwner.Lastname?.[0] || ""
                    }&backgroundColor=00C000&radius=20`}
                    alt={`${selectedOwner.Firstname || ""} ${
                      selectedOwner.Lastname || ""
                    }`}
                  />
                  <AvatarFallback>
                    {selectedOwner.Firstname?.[0] || ""}
                    {selectedOwner.Lastname?.[0] || ""}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium text-lg">
                    {selectedOwner.Firstname} {selectedOwner.Lastname}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {selectedOwner.CompanyEmail}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {selectedOwner.Occupation}
                  </p>
                </div>
              </div>

              <div className="flex items-center p-4 bg-red-50 rounded-md">
                <AlertTriangle className="h-5 w-5 text-red-500 mr-2" />
                <p className="text-sm text-red-700">
                  Cette action retirera tous les droits de propriétaire à cet
                  utilisateur. Il deviendra un employé standard.
                </p>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setRemoveDialogOpen(false)}
            >
              Annuler
            </Button>
            <Button
              variant="destructive"
              onClick={handleRemoveOwner}
              disabled={isRemoving}
            >
              {isRemoving
                ? "Suppression en cours..."
                : "Confirmer la suppression"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Leave Company Dialog */}
      <Dialog open={leaveDialogOpen} onOpenChange={setLeaveDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Quitter l'entreprise</DialogTitle>
            <DialogDescription>
              Vous êtes sur le point de quitter cette entreprise en tant que
              propriétaire.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-2">
            <div className="flex items-center p-4 bg-red-50 rounded-md">
              <AlertTriangle className="h-5 w-5 text-red-500 mr-2" />
              <div className="text-sm text-red-700">
                <p className="font-medium">
                  Attention : Cette action est irréversible.
                </p>
                <p className="mt-1">
                  Si vous êtes le seul propriétaire, vous ne pourrez pas quitter
                  l'entreprise sans transférer la propriété à un autre
                  utilisateur.
                </p>
              </div>
            </div>

            <div className="p-4 border rounded-lg">
              <p className="text-sm text-muted-foreground">
                En quittant l'entreprise, vous perdrez tous vos droits d'accès
                et ne pourrez plus gérer cette entreprise.
              </p>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setLeaveDialogOpen(false)}>
              Annuler
            </Button>
            <Button
              variant="destructive"
              onClick={handleLeaveCompany}
              disabled={isLeaving}
            >
              {isLeaving ? "Traitement en cours..." : "Confirmer le départ"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function OwnerManagementSkeleton() {
  return (
    <div className="container mx-auto py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <div>
          <Skeleton className="h-8 w-64 mb-2" />
          <Skeleton className="h-4 w-96" />
        </div>
        <div className="mt-4 md:mt-0 flex gap-2">
          <Skeleton className="h-10 w-40" />
          <Skeleton className="h-10 w-40" />
        </div>
      </div>

      <div className="mb-4">
        <Skeleton className="h-10 w-64" />
      </div>

      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-48 mb-2" />
          <Skeleton className="h-4 w-72" />
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Skeleton className="h-10 w-full" />
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-16 w-full" />
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
