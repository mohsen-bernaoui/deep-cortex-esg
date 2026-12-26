
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import {
  Building,
  Mail,
  Phone,
  Globe,
  MapPin,
  Calendar,
  Users,
  Briefcase,
  CheckCircle,
  Linkedin,
  Twitter,
  Facebook,
  Instagram,
  Youtube,
} from "lucide-react";
import type { Company } from "@/Types/Company/Company";
import type { CompanyInformation } from "@/Types/Company/Company Information/Company Information";
import { Separator } from "@/components/ui/separator";

interface CompanyDetailModalProps {
  company: Company;
  companyInfo: CompanyInformation;
  isOpen: boolean;
  onClose: () => void;
  onJoin: () => void;
}

export default function CompanyDetailModal({
  company,
  companyInfo,
  isOpen,
  onClose,
  onJoin,
}: CompanyDetailModalProps) {
  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString("fr-FR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[900px] max-h-[100vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-start justify-between">
            <div>
              <DialogTitle className="text-2xl font-bold">
                {companyInfo.CompanyName}
              </DialogTitle>
              <DialogDescription>
                {companyInfo.CompanySectorOfActivity.join(", ")}
              </DialogDescription>
            </div>
            <div>
              {company.Verified && (
                <Badge className="bg-green-100 text-green-800 border-green-200 flex items-center gap-1">
                  <CheckCircle size={12} />
                  Entreprise Vérifiée
                </Badge>
              )}
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Description */}
          <div>
            <h4 className="font-semibold mb-2">À propos</h4>
            <p className="text-sm text-muted-foreground whitespace-pre-line">
              {companyInfo.CompanyDescription}
            </p>

            {companyInfo.CompanySpecialities &&
              companyInfo.CompanySpecialities.length > 0 && (
                <div className="mt-4">
                  <h4 className="font-semibold mb-2">Spécialités</h4>
                  <div className="flex flex-wrap gap-2">
                    {companyInfo.CompanySpecialities.map((specialty, index) => (
                      <Badge key={index} variant="secondary">
                        {specialty}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
          </div>

          <Separator />

          {/* General Information */}
          <div>
            <h4 className="font-semibold mb-3">Informations générales</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center gap-2">
                <Building className="text-primary" size={18} />
                <div>
                  <p className="text-sm text-muted-foreground">Type</p>
                  <p>{companyInfo.CompanyType}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Calendar className="text-primary" size={18} />
                <div>
                  <p className="text-sm text-muted-foreground">Fondée en</p>
                  <p>{new Date(companyInfo.CompanyFounded).getFullYear()}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Users className="text-primary" size={18} />
                <div>
                  <p className="text-sm text-muted-foreground">Employés</p>
                  <p>{company.Employees.length}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Briefcase className="text-primary" size={18} />
                <div>
                  <p className="text-sm text-muted-foreground">Fondateurs</p>
                  <p>{companyInfo.CompanyFounderName.join(", ")}</p>
                </div>
              </div>
            </div>
          </div>

          <Separator />

          {/* Contact Information */}
          <div>
            <h4 className="font-semibold mb-3">Contact</h4>
            <div className="space-y-3">
              {companyInfo.CompanyEmail && (
                <div className="flex items-start gap-2">
                  <Mail className="text-primary mt-1" size={16} />
                  <div>
                    {typeof companyInfo.CompanyEmail === "string" ? (
                      <p className="text-sm">{companyInfo.CompanyEmail}</p>
                    ) : (
                      Array.isArray(companyInfo.CompanyEmail) &&
                      companyInfo.CompanyEmail.map((email, index) => (
                        <p key={index} className="text-sm">
                          {email}
                        </p>
                      ))
                    )}
                  </div>
                </div>
              )}

              {companyInfo.CompanyPhone && (
                <div className="flex items-start gap-2">
                  <Phone className="text-primary mt-1" size={16} />
                  <div>
                    {typeof companyInfo.CompanyPhone === "number" ? (
                      <p className="text-sm">{companyInfo.CompanyPhone}</p>
                    ) : (
                      Array.isArray(companyInfo.CompanyPhone) &&
                      companyInfo.CompanyPhone.map((phone, index) => (
                        <p key={index} className="text-sm">
                          {phone}
                        </p>
                      ))
                    )}
                  </div>
                </div>
              )}

              {companyInfo.CompanyWebsite && (
                <div className="flex items-center gap-2">
                  <Globe className="text-primary" size={16} />
                  <a
                    href={companyInfo.CompanyWebsite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-primary hover:underline"
                  >
                    {companyInfo.CompanyWebsite}
                  </a>
                </div>
              )}

              {companyInfo.CompanyAddress && (
                <div className="flex items-start gap-2">
                  <MapPin className="text-primary mt-1" size={16} />
                  <div className="text-sm">
                    <p>{companyInfo.CompanyAddress.CompanyStreet}</p>
                    <p>
                      {companyInfo.CompanyAddress.CompanyZipCode}{" "}
                      {companyInfo.CompanyAddress.CompanyCity}
                    </p>
                    <p>
                      {companyInfo.CompanyAddress.CompanyState},{" "}
                      {companyInfo.CompanyAddress.CompanyCountry}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Social Media */}
          {(companyInfo.CompanyLinkedin ||
            companyInfo.CompanyTwitter ||
            companyInfo.CompanyFacebook ||
            companyInfo.CompanyInstagram ||
            companyInfo.CompanyYoutube) && (
            <div>
              <h4 className="font-semibold mb-3">Réseaux sociaux</h4>
              <div className="flex flex-wrap gap-4">
                {companyInfo.CompanyLinkedin && (
                  <a
                    href={companyInfo.CompanyLinkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:text-primary/80"
                  >
                    <Linkedin size={20} />
                  </a>
                )}

                {companyInfo.CompanyTwitter && (
                  <a
                    href={companyInfo.CompanyTwitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:text-primary/80"
                  >
                    <Twitter size={20} />
                  </a>
                )}

                {companyInfo.CompanyFacebook && (
                  <a
                    href={companyInfo.CompanyFacebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:text-primary/80"
                  >
                    <Facebook size={20} />
                  </a>
                )}

                {companyInfo.CompanyInstagram && (
                  <a
                    href={companyInfo.CompanyInstagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:text-primary/80"
                  >
                    <Instagram size={20} />
                  </a>
                )}

                {companyInfo.CompanyYoutube && (
                  <a
                    href={companyInfo.CompanyYoutube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:text-primary/80"
                  >
                    <Youtube size={20} />
                  </a>
                )}
              </div>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Fermer
          </Button>
          <Button onClick={onJoin}>Rejoindre cette entreprise</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
