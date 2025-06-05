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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { usePromoteEmployee } from "@/Hooks/Service/Super Admin/Use-Employee";

interface EmployeePromoteModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  employeeId: string | null;
}

export function EmployeePromoteModal({
  open,
  onOpenChange,
  employeeId,
}: EmployeePromoteModalProps) {
  const [formData, setFormData] = useState({
    occupation: "",
    linkedInProfile: "",
    userDescription: "",
  });

  const promoteEmployee = usePromoteEmployee();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!employeeId) return;

    promoteEmployee.mutate(
      {
        employeeId,
        promotionData: formData,
      },
      {
        onSuccess: () => {
          onOpenChange(false);
          setFormData({
            occupation: "",
            linkedInProfile: "",
            userDescription: "",
          });
        },
      }
    );
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Promouvoir l'Employé</DialogTitle>
          <DialogDescription>
            Promouvoir cet employé au rang de propriétaire de l'entreprise.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="occupation">Nouveau Poste</Label>
            <Input
              id="occupation"
              value={formData.occupation}
              onChange={(e) =>
                setFormData({ ...formData, occupation: e.target.value })
              }
              placeholder="Ex: Directeur Général"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="linkedInProfile">Profil LinkedIn</Label>
            <Input
              id="linkedInProfile"
              value={formData.linkedInProfile}
              onChange={(e) =>
                setFormData({ ...formData, linkedInProfile: e.target.value })
              }
              placeholder="https://linkedin.com/in/..."
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="userDescription">Description</Label>
            <Textarea
              id="userDescription"
              value={formData.userDescription}
              onChange={(e) =>
                setFormData({ ...formData, userDescription: e.target.value })
              }
              placeholder="Description du nouveau rôle..."
              rows={3}
            />
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Annuler
            </Button>
            <Button type="submit" disabled={promoteEmployee.isLoading}>
              {promoteEmployee.isLoading ? "Promotion..." : "Promouvoir"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
