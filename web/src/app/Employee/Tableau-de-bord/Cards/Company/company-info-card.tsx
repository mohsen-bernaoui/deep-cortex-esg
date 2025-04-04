import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CompanyInformation } from "@/Types/Company/Company Information/Company Information";
import { Building2, Globe, Phone, Mail } from "lucide-react";

interface CompanyInfoCardProps {
  companyInfo: CompanyInformation | null;
}

export default function CompanyInfoCard({ companyInfo }: CompanyInfoCardProps) {
  if (!companyInfo) return null;

  return (
    <Card className="border rounded-lg shadow-sm hover:shadow-md transition-shadow">
      <CardHeader className="pb-4">
        <CardTitle className="text-xl font-semibold">Entreprise</CardTitle>
        <CardDescription className="text-muted-foreground">
          Informations sur votre entreprise
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-primary/10 rounded-full">
            <Building2 className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h3 className="text-lg font-semibold">{companyInfo.CompanyName}</h3>
            <p className="text-muted-foreground font-medium">
              {companyInfo.CompanyType}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          {companyInfo.CompanyWebsite && (
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-full">
                <Globe className="h-4 w-4 text-primary" />
              </div>
              <a
                href={companyInfo.CompanyWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                {companyInfo.CompanyWebsite}
              </a>
            </div>
          )}
          {companyInfo.CompanyPhone && (
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-full">
                <Phone className="h-4 w-4 text-primary" />
              </div>
              <p className="font-medium">{companyInfo.CompanyPhone}</p>
            </div>
          )}
          {companyInfo.CompanyEmail && (
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-full">
                <Mail className="h-4 w-4 text-primary" />
              </div>
              <p className="font-medium">{companyInfo.CompanyEmail}</p>
            </div>
          )}
        </div>

        {companyInfo.CompanySectorOfActivity?.length > 0 && (
          <div className="space-y-3">
            <h4 className="font-semibold text-muted-foreground">
              Secteurs d'activité
            </h4>
            <div className="flex flex-wrap gap-2">
              {companyInfo.CompanySectorOfActivity.map((sector, index) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className="px-3 py-1 font-medium"
                >
                  {sector}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
