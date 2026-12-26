import { CheckCircle, XCircle } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CompanyInformation } from "@/Types/Company/Company Information/Company Information";
import { Company } from "@/Types/Company/Company";
import { VerificationDocument } from "@/Types/Company/Documents/Verification Document";

interface CompanyInfoCardProps {
  readonly companyInfo: CompanyInformation;
  readonly company: Company;
  readonly verificationDocuement?: VerificationDocument;
}

function CompanyInfoCard({
  companyInfo,
  company,
  verificationDocuement,
}: CompanyInfoCardProps) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle>Informations de l'entreprise</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col md:flex-row gap-6">
          <div className="flex-shrink-0">
            <img
              src={companyInfo.CompanyLogo ?? "/placeholder.svg"}
              alt={companyInfo.CompanyName}
              width={100}
              height={100}
              className="rounded-md border"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                Nom de l'entreprise
              </p>
              <p className="font-medium">{companyInfo.CompanyName}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                Date de fondation
              </p>
              <p className="font-medium">
                {new Date(companyInfo.CompanyFounded).toLocaleDateString(
                  "fr-FR",
                  {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  }
                )}
              </p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                Secteur d'activité
              </p>
              <p className="font-medium">
                {companyInfo.CompanySectorOfActivity}
              </p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                Statut de vérification
              </p>
              <div className="flex items-center gap-2">
                {company.Verified ? (
                  <>
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span className="font-medium">Vérifié</span>
                  </>
                ) : (
                  <>
                    <XCircle className="h-5 w-5 text-amber-500" />
                    <span className="font-medium">Non vérifié</span>
                  </>
                )}
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                Documents
              </p>
              <div className="flex items-center gap-2">
                {company.OrganizationDocument?.CompanyVerifications &&
                company.OrganizationDocument?.CompanyVerifications?.length >
                  0 ? (
                  verificationDocuement?.Validated ? (
                    <Badge className="bg-green-500">Validés</Badge>
                  ) : (
                    <Badge
                      variant="outline"
                      className="text-amber-500 border-amber-500"
                    >
                      En attente
                    </Badge>
                  )
                ) : (
                  <Badge
                    variant="outline"
                    className="text-destructive border-destructive"
                  >
                    Non soumis
                  </Badge>
                )}
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default CompanyInfoCard;
