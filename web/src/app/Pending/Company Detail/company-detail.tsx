import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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
  Clock,
  CheckCircle,
  XCircle,
  Linkedin,
  Twitter,
  Facebook,
  Instagram,
  Youtube,
} from "lucide-react";
import { useState } from "react";
import { useParams } from "react-router-dom";
import { UserId } from "@/LocalStorageUtils/Local Storage Utils";
import {
  useCancelJoinCompany,
  useViewRequestFromCompany,
} from "@/Hooks/Service/Pending/Use-Pending";
import { CompanyDetailSkeleton } from "../Home/Skeleton/company-detail-skeleton";
import { ConfirmationModal } from "../Home/Join Requests/confirmation-modal";

export default function CompanyDetail() {
  const { companyId } = useParams<{ companyId: string }>();
  const userId = UserId() as string;
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const { data: company, isLoading: companyLoading } =
    useViewRequestFromCompany(userId, companyId as string);
  const { mutate: cancelJoinRequest } = useCancelJoinCompany(
    userId,
    companyId as string
  );
  const onCancelRequest = () => {
    setIsConfirmModalOpen(true);
  };
  const handleCancelRequest = () => {
    cancelJoinRequest();
    setIsConfirmModalOpen(false);
  };
  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString("fr-FR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (companyLoading) {
    return <CompanyDetailSkeleton />;
  }

  if (!company || !company.CompanyInformation) {
    return <div>Company not found</div>;
  }

  const companyInfo = company.CompanyInformation;

  // Safe access to potentially undefined properties
  const companySector = companyInfo.CompanySectorOfActivity?.join(", ") || "";
  const companySpecialities = companyInfo.CompanySpecialities || [];
  const companyFounders = companyInfo.CompanyFounderName?.join(", ") || "";

  const employeesCount = company.Employees?.length || 0;

  return (
    <div className="container mx-auto py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Company Main Info */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl font-bold">{companyInfo.CompanyName}</h1>
              {companySector && (
                <p className="text-muted-foreground">{companySector}</p>
              )}
            </div>

            <div>
              {company.Verified && (
                <Badge className="bg-green-100 text-green-800 border-green-200">
                  Entreprise Vérifiée
                </Badge>
              )}
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>À propos</CardTitle>
            </CardHeader>
            <CardContent>
              {companyInfo.CompanyDescription && (
                <p className="whitespace-pre-line">
                  {companyInfo.CompanyDescription}
                </p>
              )}

              {companySpecialities.length > 0 && (
                <div className="mt-4">
                  <h4 className="font-semibold mb-2">Spécialités</h4>
                  <div className="flex flex-wrap gap-2">
                    {companySpecialities.map((specialty, index) => (
                      <Badge key={index} variant="secondary">
                        {specialty}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Informations générales</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center gap-2">
                <Building className="text-primary" size={18} />
                <div>
                  <p className="text-sm text-muted-foreground">Type</p>
                  <p>{companyInfo.CompanyType}</p>
                </div>
              </div>

              {companyInfo.CompanyFounded && (
                <div className="flex items-center gap-2">
                  <Calendar className="text-primary" size={18} />
                  <div>
                    <p className="text-sm text-muted-foreground">Fondée en</p>
                    <p>{new Date(companyInfo.CompanyFounded).getFullYear()}</p>
                  </div>
                </div>
              )}

              <div className="flex items-center gap-2">
                <Users className="text-primary" size={18} />
                <div>
                  <p className="text-sm text-muted-foreground">Employés</p>
                  <p>{employeesCount}</p>
                </div>
              </div>

              {companyFounders && (
                <div className="flex items-center gap-2">
                  <Briefcase className="text-primary" size={18} />
                  <div>
                    <p className="text-sm text-muted-foreground">Fondateurs</p>
                    <p>{companyFounders}</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Join Request Status */}
          {company.JoinRequest && (
            <Card
              className={`border-l-4 ${
                company.JoinRequest.Status === "pending"
                  ? "border-l-amber-500"
                  : company.JoinRequest.Status === "approved"
                  ? "border-l-green-500"
                  : "border-l-red-500"
              }`}
            >
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">
                  Statut de votre demande
                </CardTitle>
                <CardDescription>
                  Soumise le {formatDate(company.JoinRequest.createdAt)}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2 mb-4">
                  {company.JoinRequest.Status === "pending" && (
                    <>
                      <Clock className="text-amber-500" size={18} />
                      <span className="font-medium">
                        En attente d&apos;approbation
                      </span>
                    </>
                  )}
                  {company.JoinRequest.Status === "approved" && (
                    <>
                      <CheckCircle className="text-green-500" size={18} />
                      <span className="font-medium">Approuvée</span>
                    </>
                  )}
                  {company.JoinRequest.Status === "rejected" && (
                    <>
                      <XCircle className="text-red-500" size={18} />
                      <span className="font-medium">Rejetée</span>
                    </>
                  )}
                </div>

                {company.JoinRequest.Status === "pending" && (
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={onCancelRequest}
                  >
                    Annuler la demande
                  </Button>
                )}

                {company.JoinRequest.Status === "rejected" && (
                  <Button className="w-full" onClick={onJoinCompany}>
                    Soumettre une nouvelle demande
                  </Button>
                )}
              </CardContent>
            </Card>
          )}
          {/* Join Company Button */}
          {!company.JoinRequest && (
            <Card>
              <CardContent className="pt-6">
                <Button className="w-full" onClick={onJoinCompany}>
                  Rejoindre cette entreprise
                </Button>
              </CardContent>
            </Card>
          )}
          {/* Contact Information */}
          <Card>
            <CardHeader>
              <CardTitle>Contact</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Email - single string value */}
              {companyInfo.CompanyEmail && (
                <div className="flex items-start gap-2">
                  <Mail className="text-primary mt-1" size={16} />
                  <p className="text-sm">{companyInfo.CompanyEmail}</p>
                </div>
              )}

              {/* Phone - single number value */}
              {companyInfo.CompanyPhone && (
                <div className="flex items-start gap-2">
                  <Phone className="text-primary mt-1" size={16} />
                  <p className="text-sm">{companyInfo.CompanyPhone}</p>
                </div>
              )}

              {/* Website */}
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

              {/* Address */}
              {companyInfo.CompanyAddress && (
                <div className="flex items-start gap-2">
                  <MapPin className="text-primary mt-1" size={16} />
                  <div className="text-sm">
                    {companyInfo.CompanyAddress.CompanyStreet && (
                      <p>{companyInfo.CompanyAddress.CompanyStreet}</p>
                    )}
                    {companyInfo.CompanyAddress.CompanyZipCode && (
                      <p>
                        {companyInfo.CompanyAddress.CompanyZipCode}{" "}
                        {companyInfo.CompanyAddress.CompanyCity}
                      </p>
                    )}
                    <p>
                      {companyInfo.CompanyAddress.CompanyState && (
                        <>
                          {companyInfo.CompanyAddress.CompanyState}
                          {", "}
                        </>
                      )}
                      {companyInfo.CompanyAddress.CompanyCountry}
                    </p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
          {/* Social Media */}
          {(companyInfo.CompanyLinkedin ||
            companyInfo.CompanyTwitter ||
            companyInfo.CompanyFacebook ||
            companyInfo.CompanyInstagram ||
            companyInfo.CompanyYoutube) && (
            <Card>
              <CardHeader>
                <CardTitle>Réseaux sociaux</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-4">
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
              </CardContent>
            </Card>
          )}
        </div>
        <ConfirmationModal
          isOpen={isConfirmModalOpen}
          onClose={() => setIsConfirmModalOpen(false)}
          onConfirm={handleCancelRequest}
          title="Annuler la demande"
          description="Êtes-vous sûr de vouloir annuler cette demande d'adhésion ? Cette action ne peut pas être annulée."
          confirmText="Oui, annuler"
          cancelText="Non, conserver"
        />
      </div>
    </div>
  );
}

function onJoinCompany() {
  // Implement join company logic
}
