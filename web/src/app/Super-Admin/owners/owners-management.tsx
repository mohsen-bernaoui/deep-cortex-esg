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
import { OwnersTable } from "./owners-table";
import { OwnerTransferModal } from "./owner-transfer-modal";
import { useGetAllOwners } from "@/Hooks/Service/Super Admin/Use-OwnerShip";

export default function OwnersManagement() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isTransferModalOpen, setIsTransferModalOpen] = useState(false);
  const [selectedOwner, setSelectedOwner] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  const { data: ownersData, isLoading } = useGetAllOwners({
    page,
    limit: 10,
  });

  return (
    <div className="flex flex-1 flex-col gap-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Gestion des Propriétaires
          </h1>
          <p className="text-muted-foreground">
            Gérez les propriétaires d'entreprises et leurs droits
          </p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Propriétaires</CardTitle>
          <CardDescription>
            Liste de tous les propriétaires d'entreprises
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-2 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Rechercher un propriétaire..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8"
              />
            </div>
          </div>
          <OwnersTable
            data={ownersData?.data || []}
            isLoading={isLoading}
            page={page}
            totalPages={ownersData?.totalPages || 1}
            onPageChange={setPage}
            onTransfer={(ownerId) => {
              setSelectedOwner(ownerId);
              setIsTransferModalOpen(true);
            }}
          />
        </CardContent>
      </Card>

      <OwnerTransferModal
        open={isTransferModalOpen}
        onOpenChange={setIsTransferModalOpen}
        ownerId={selectedOwner}
      />
    </div>
  );
}
