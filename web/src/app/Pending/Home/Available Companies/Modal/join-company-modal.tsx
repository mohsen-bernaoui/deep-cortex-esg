import type React from "react";

import { useState } from "react";
import { Button } from "@/components/ui/button";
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
import { Company } from "@/Types/Company/Company";
import { CompanyInformation } from "@/Types/Company/Company Information/Company Information";

interface JoinCompanyModalProps {
  readonly company: Company | null;
  readonly companyInfo: CompanyInformation;
  readonly isOpen: boolean;
  readonly onClose: () => void;
  readonly onSubmit: (data: {
    companyId: string;
    occupation: string;
    linkedInProfile: string;
    userDescription: string;
    companyEmail?: string;
  }) => void;
}

export default function JoinCompanyModal({
  company,
  companyInfo,
  isOpen,
  onClose,
  onSubmit,
}: JoinCompanyModalProps) {
  const [occupation, setOccupation] = useState("");
  const [linkedInProfile, setLinkedInProfile] = useState("");
  const [userDescription, setUserDescription] = useState("");
  const [companyEmail, setCompanyEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company) return;

    onSubmit({
      companyId: company._id,
      occupation,
      linkedInProfile,
      userDescription,
      companyEmail: companyEmail || undefined,
    });

    // Reset form
    setOccupation("");
    setLinkedInProfile("");
    setUserDescription("");
    setCompanyEmail("");
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[700px]">
        <DialogHeader>
          <DialogTitle>
            Rejoindre {companyInfo?.CompanyName || "l'entreprise"}
          </DialogTitle>
          <DialogDescription>
            Veuillez fournir des informations supplémentaires pour votre demande
            d&apos;adhésion.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="occupation">
              Poste <span className="text-red-500">*</span>
            </Label>
            <Input
              id="occupation"
              value={occupation}
              onChange={(e) => setOccupation(e.target.value)}
              placeholder="Ex: Développeur Frontend"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="companyEmail">Email Professionnel</Label>
            <Input
              id="companyEmail"
              type="email"
              value={companyEmail}
              onChange={(e) => setCompanyEmail(e.target.value)}
              placeholder="votre.email@entreprise.com"
            />
            <p className="text-xs text-muted-foreground">
              Optionnel - Votre email professionnel si vous en avez un
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="linkedInProfile">Profil LinkedIn</Label>
            <Input
              id="linkedInProfile"
              value={linkedInProfile}
              onChange={(e) => setLinkedInProfile(e.target.value)}
              placeholder="https://linkedin.com/in/votre-profil"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="userDescription">
              Description <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="userDescription"
              value={userDescription}
              onChange={(e) => setUserDescription(e.target.value)}
              placeholder="Décrivez brièvement votre expérience et pourquoi vous souhaitez rejoindre cette entreprise"
              rows={4}
              required
            />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Annuler
            </Button>
            <Button type="submit">Soumettre la demande</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
