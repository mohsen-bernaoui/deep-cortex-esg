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
import {
  MoreHorizontal,
  Eye,
  ArrowRightLeft,
  TrendingDown,
  Trash2,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { OwnersTableSkeleton } from "./owners-table-skeleton";
import { format } from "date-fns";
import { fr } from "date-fns/locale";

interface Owner {
  Owner: {
    _id: string;
    Occupation: string;
    OwnerShip: boolean;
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

interface OwnersTableProps {
  data: Owner[];
  isLoading: boolean;
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onTransfer: (ownerId: string) => void;
}

export function OwnersTable({
  data,
  isLoading,
  page,
  totalPages,
  onPageChange,
  onTransfer,
}: OwnersTableProps) {
  if (isLoading) {
    return <OwnersTableSkeleton />;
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
            <TableHead>Propriété</TableHead>
            <TableHead>Statut</TableHead>
            <TableHead>Date de Nomination</TableHead>
            <TableHead className="w-[70px]">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((owner) => (
            <TableRow key={owner.Owner._id}>
              <TableCell className="font-medium">
                {`${owner.UserInformation.Firstname} ${owner.UserInformation.Lastname}`}
              </TableCell>
              <TableCell>{owner.User.Email}</TableCell>
              <TableCell>{owner.CompanyInformation.CompanyName}</TableCell>
              <TableCell>{owner.Owner.Occupation}</TableCell>
              <TableCell>
                <Badge
                  variant={owner.Owner.OwnerShip ? "default" : "secondary"}
                >
                  {owner.Owner.OwnerShip ? "Propriétaire" : "Ancien"}
                </Badge>
              </TableCell>
              <TableCell>
                <Badge variant={owner.Owner.Active ? "default" : "secondary"}>
                  {owner.Owner.Active ? "Actif" : "Inactif"}
                </Badge>
              </TableCell>
              <TableCell>
                {format(new Date(owner.Owner.DateOfEmployment), "dd/MM/yyyy", {
                  locale: fr,
                })}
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
                    {owner.Owner.OwnerShip && (
                      <DropdownMenuItem
                        onClick={() => onTransfer(owner.Owner._id)}
                      >
                        <ArrowRightLeft className="mr-2 h-4 w-4" />
                        Transférer
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuItem>
                      <TrendingDown className="mr-2 h-4 w-4" />
                      Rétrograder
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive">
                      <Trash2 className="mr-2 h-4 w-4" />
                      Retirer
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
