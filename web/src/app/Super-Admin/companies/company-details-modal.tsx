"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { useGetCompanyDetails } from "@/Hooks/Service/Super Admin/Use-Company";

interface CompanyDetailsModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  company: any;
  onUpdate: () => void;
}

export function CompanyDetailsModal({
  open,
  onOpenChange,
  company,
  onUpdate,
}: CompanyDetailsModalProps) {
  const { data: companyDetails, isLoading } = useGetCompanyDetails(
    company?._id ?? "",
    {
      enabled: !!company?._id && open,
    }
  );

  if (!company) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[700px] max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Détails de l'Entreprise</DialogTitle>
          <DialogDescription>
            Informations complètes sur l'entreprise sélectionnée
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Informations de base */}
          <div>
            <h3 className="text-lg font-semibold mb-3">
              Informations Générales
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-muted-foreground">
                  Nom de l'Entreprise
                </label>
                <p className="text-sm font-medium">
                  {company.CompanyInformation?.CompanyName || "Non renseigné"}
                </p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">
                  Email
                </label>
                <p className="text-sm">
                  {company.CompanyInformation?.CompanyEmail || "Non renseigné"}
                </p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">
                  Type
                </label>
                <div className="mt-1">
                  <Badge variant="outline">
                    {company.CompanyInformation?.CompanyType || "Non défini"}
                  </Badge>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">
                  Téléphone
                </label>
                <p className="text-sm">
                  {company.CompanyInformation?.CompanyPhone || "Non renseigné"}
                </p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">
                  Site Web
                </label>
                <p className="text-sm">
                  {company.CompanyInformation?.CompanyWebsite ||
                    "Non renseigné"}
                </p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">
                  Date de Fondation
                </label>
                <p className="text-sm">
                  {company.CompanyInformation?.CompanyFounded
                    ? format(
                        new Date(company.CompanyInformation.CompanyFounded),
                        "dd/MM/yyyy",
                        { locale: fr }
                      )
                    : "Non renseigné"}
                </p>
              </div>
            </div>
          </div>

          <Separator />

          {/* Secteurs d'activité */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Secteurs d'Activité</h3>
            <div className="flex flex-wrap gap-2">
              {company.CompanyInformation?.CompanySectorOfActivity?.map(
                (sector: string, index: number) => (
                  <Badge key={index} variant="secondary">
                    {sector}
                  </Badge>
                )
              ) || (
                <p className="text-sm text-muted-foreground">
                  Aucun secteur défini
                </p>
              )}
            </div>
          </div>

          <Separator />

          {/* Adresse */}
          {company.CompanyInformation?.CompanyAddress && (
            <>
              <div>
                <h3 className="text-lg font-semibold mb-3">Adresse</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">
                      Pays
                    </label>
                    <p className="text-sm">
                      {company.CompanyInformation.CompanyAddress
                        .CompanyCountry || "Non renseigné"}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">
                      État/Région
                    </label>
                    <p className="text-sm">
                      {company.CompanyInformation.CompanyAddress.CompanyState ||
                        "Non renseigné"}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">
                      Ville
                    </label>
                    <p className="text-sm">
                      {company.CompanyInformation.CompanyAddress.CompanyCity ||
                        "Non renseigné"}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">
                      Code Postal
                    </label>
                    <p className="text-sm">
                      {company.CompanyInformation.CompanyAddress
                        .CompanyZipCode || "Non renseigné"}
                    </p>
                  </div>
                  <div className="col-span-2">
                    <label className="text-sm font-medium text-muted-foreground">
                      Rue
                    </label>
                    <p className="text-sm">
                      {company.CompanyInformation.CompanyAddress
                        .CompanyStreet || "Non renseigné"}
                    </p>
                  </div>
                </div>
              </div>
              <Separator />
            </>
          )}

          {/* Description */}
          {company.CompanyInformation?.CompanyDescription && (
            <>
              <div>
                <h3 className="text-lg font-semibold mb-3">Description</h3>
                <p className="text-sm text-muted-foreground">
                  {company.CompanyInformation.CompanyDescription}
                </p>
              </div>
              <Separator />
            </>
          )}

          {/* Statut et dates */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Statut et Dates</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-muted-foreground">
                  Statut
                </label>
                <div className="mt-1">
                  <Badge variant={company.Active ? "default" : "secondary"}>
                    {company.Active ? "Active" : "Inactive"}
                  </Badge>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">
                  Vérification
                </label>
                <div className="mt-1">
                  <Badge variant={company.Verified ? "default" : "destructive"}>
                    {company.Verified ? "Vérifiée" : "Non vérifiée"}
                  </Badge>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">
                  Date de Création
                </label>
                <p className="text-sm">
                  {format(new Date(company.createdAt), "dd/MM/yyyy à HH:mm", {
                    locale: fr,
                  })}
                </p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">
                  Dernière Mise à Jour
                </label>
                <p className="text-sm">
                  {format(
                    new Date(company.updatedAt || company.createdAt),
                    "dd/MM/yyyy à HH:mm",
                    { locale: fr }
                  )}
                </p>
              </div>
            </div>
          </div>

          {/* Réseaux sociaux */}
          {(company.CompanyInformation?.CompanyLinkedin ||
            company.CompanyInformation?.CompanyTwitter ||
            company.CompanyInformation?.CompanyFacebook) && (
            <>
              <Separator />
              <div>
                <h3 className="text-lg font-semibold mb-3">Réseaux Sociaux</h3>
                <div className="grid grid-cols-2 gap-4">
                  {company.CompanyInformation.CompanyLinkedin && (
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">
                        LinkedIn
                      </label>
                      <p className="text-sm">
                        {company.CompanyInformation.CompanyLinkedin}
                      </p>
                    </div>
                  )}
                  {company.CompanyInformation.CompanyTwitter && (
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">
                        Twitter
                      </label>
                      <p className="text-sm">
                        {company.CompanyInformation.CompanyTwitter}
                      </p>
                    </div>
                  )}
                  {company.CompanyInformation.CompanyFacebook && (
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">
                        Facebook
                      </label>
                      <p className="text-sm">
                        {company.CompanyInformation.CompanyFacebook}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
