"use client";

import type React from "react";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useTransferOwnership, useGetAllOwners } from "@/Hooks/Service/Super Admin/Use-OwnerShip";

interface OwnerTransferModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  ownerId: string | null;
}

export function OwnerTransferModal({
  open,
  onOpenChange,
  ownerId,
}: OwnerTransferModalProps) {
  const [selectedOwner, setSelectedOwner] = useState("");

  const transferOwnership = useTransferOwnership();
  const { data: ownersData } = useGetAllOwners({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ownerId || !selectedOwner) return;

    transferOwnership.mutate(
      {
        fromOwnerId: ownerId,
        toOwnerId: selectedOwner,
      },
      {
        onSuccess: () => {
          onOpenChange(false);
          setSelectedOwner("");
        },
      }
    );
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Transférer la Propriété</DialogTitle>
          <DialogDescription>
            Sélectionnez le nouveau propriétaire pour transférer les droits de
            propriété.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="newOwner">Nouveau Propriétaire</Label>
            <Select value={selectedOwner} onValueChange={setSelectedOwner}>
              <SelectTrigger>
                <SelectValue placeholder="Sélectionner un propriétaire" />
              </SelectTrigger>
              <SelectContent>
                {ownersData?.data?.map((owner: any) => (
                  <SelectItem key={owner.Owner._id} value={owner.Owner._id}>
                    {`${owner.UserInformation.Firstname} ${owner.UserInformation.Lastname} - ${owner.CompanyInformation.CompanyName}`}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Annuler
            </Button>
            <Button
              type="submit"
              disabled={transferOwnership.isLoading || !selectedOwner}
            >
              {transferOwnership.isLoading ? "Transfert..." : "Transférer"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
