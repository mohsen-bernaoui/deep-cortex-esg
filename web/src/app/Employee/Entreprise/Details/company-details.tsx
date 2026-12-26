import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Building2,
  Calendar,
  MapPin,
  Phone,
  Mail,
  Globe,
  Info,
  Star,
  User,
} from "lucide-react";
import { CompanyInformation } from "@/Types/Company/Company Information/Company Information";

interface CompanyDetailViewProps {
  companyInfo: CompanyInformation | null;
}

export default function CompanyDetailView({
  companyInfo,
}: CompanyDetailViewProps) {
  if (!companyInfo) return null;

  return (
    <Card className="overflow-hidden border rounded-lg shadow-sm hover:shadow-md transition-shadow">
      {/* Header with gradient and logo */}
      <div className="h-48 bg-gradient-to-r from-primary/20 to-primary/10 relative">
        {companyInfo.CompanyLogo ? (
          <div className="absolute bottom-0 left-6 transform translate-y-1/2 w-28 h-28 rounded-xl overflow-hidden border-4 border-background bg-background shadow-md">
            <img
              src={companyInfo.CompanyLogo}
              alt={`${companyInfo.CompanyName} logo`}
              className="w-full h-full object-contain p-2"
            />
          </div>
        ) : (
          <div className="absolute bottom-0 left-6 transform translate-y-1/2 w-28 h-28 rounded-xl overflow-hidden border-4 border-background bg-primary/10 flex items-center justify-center shadow-md">
            <span className="text-4xl font-bold text-primary/80">
              {companyInfo.CompanyName.substring(0, 2).toUpperCase()}
            </span>
          </div>
        )}
      </div>

      <CardContent className="pt-20 pb-8 px-6">
        <div className="space-y-8">
          {/* Company name and basic info */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-3xl font-bold tracking-tight">
                {companyInfo.CompanyName}
              </h1>
              <Badge variant="secondary" className="px-3 py-1 text-sm">
                {companyInfo.CompanyType}
              </Badge>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-muted-foreground">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>
                  Fondée en {new Date(companyInfo.CompanyFounded).getFullYear()}
                </span>
              </div>
              {companyInfo.CompanyFounderName?.length > 0 && (
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  <span>par {companyInfo.CompanyFounderName.join(", ")}</span>
                </div>
              )}
            </div>
          </div>

          {/* Main content grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left column - About and sectors */}
            <div className="space-y-6">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-full">
                    <Info className="h-5 w-5 text-primary" />
                  </div>
                  <h2 className="text-xl font-semibold">À propos</h2>
                </div>
                <p className="text-muted-foreground whitespace-pre-line">
                  {companyInfo.CompanyDescription ||
                    "Aucune description disponible"}
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-full">
                    <Building2 className="h-5 w-5 text-primary" />
                  </div>
                  <h2 className="text-xl font-semibold">Secteurs d'activité</h2>
                </div>
                <div className="flex flex-wrap gap-2">
                  {companyInfo.CompanySectorOfActivity?.map((sector, index) => (
                    <Badge
                      key={index}
                      variant="secondary"
                      className="px-3 py-1"
                    >
                      {sector}
                    </Badge>
                  ))}
                </div>
              </div>

              {companyInfo.CompanySpecialities?.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-full">
                      <Star className="h-5 w-5 text-primary" />
                    </div>
                    <h2 className="text-xl font-semibold">Spécialités</h2>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {companyInfo.CompanySpecialities.map(
                      (speciality, index) => (
                        <Badge
                          key={index}
                          variant="outline"
                          className="px-3 py-1"
                        >
                          {speciality}
                        </Badge>
                      )
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Right column - Address and contact */}
            <div className="space-y-6">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-full">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <h2 className="text-xl font-semibold">Adresse</h2>
                </div>
                <div className="space-y-1 text-muted-foreground">
                  <p>{companyInfo.CompanyAddress?.CompanyStreet}</p>
                  <p>
                    {companyInfo.CompanyAddress?.CompanyZipCode}{" "}
                    {companyInfo.CompanyAddress?.CompanyCity}
                  </p>
                  <p>
                    {companyInfo.CompanyAddress?.CompanyState &&
                      `${companyInfo.CompanyAddress.CompanyState}, `}
                    {companyInfo.CompanyAddress?.CompanyCountry}
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-full">
                    <Mail className="h-5 w-5 text-primary" />
                  </div>
                  <h2 className="text-xl font-semibold">Contact</h2>
                </div>
                <div className="space-y-2 text-muted-foreground">
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4" />
                    <span>{companyInfo.CompanyEmail || "Non renseigné"}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4" />
                    <span>{companyInfo.CompanyPhone || "Non renseigné"}</span>
                  </div>
                  {companyInfo.CompanyWebsite && (
                    <div className="flex items-center gap-3">
                      <Globe className="h-4 w-4" />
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
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
