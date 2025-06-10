"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface CompanyIntroductionProps {
  companyInformation: any;
  currentMetrics: any;
}

export function CompanyIntroduction({
  companyInformation,
  currentMetrics,
}: CompanyIntroductionProps) {
  if (!companyInformation) {
    return (
      <Card className="min-h-[800px]">
        <CardContent className="flex items-center justify-center h-full">
          <p className="text-gray-500">
            Informations de l'entreprise non disponibles
          </p>
        </CardContent>
      </Card>
    );
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("fr-FR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <Card className="min-h-[800px] bg-white border-0 shadow-none">
      <CardContent className="p-12">
        {/* Chapter Header */}
        <div className="mb-12">
          <div className="border-b-4 border-gray-800 pb-4 mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              CHAPITRE 1
            </h1>
            <h2 className="text-2xl text-gray-700 font-medium">
              PRÉSENTATION DE L'ENTREPRISE
            </h2>
          </div>
        </div>

        {/* Company Overview Section */}
        <section className="mb-10">
          <h3 className="text-xl font-bold text-gray-900 mb-6 border-b-2 border-gray-300 pb-2">
            1.1 APERÇU GÉNÉRAL
          </h3>

          <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
            <p className="mb-6 text-justify">
              <strong>{companyInformation.CompanyName}</strong> est une
              entreprise de type <em>{companyInformation.CompanyType}</em>{" "}
              fondée le{" "}
              <strong>{formatDate(companyInformation.CompanyFounded)}</strong>{" "}
              par{" "}
              <strong>
                {companyInformation.CompanyFounderName?.join(", ") ||
                  "Non spécifié"}
              </strong>
              . L'entreprise opère principalement dans le secteur{" "}
              <em>
                {companyInformation.CompanySectorOfActivity?.join(", ") ||
                  "Non spécifié"}
              </em>
              .
            </p>

            {companyInformation.CompanyDescription && (
              <p className="mb-6 text-justify">
                {companyInformation.CompanyDescription}
              </p>
            )}
          </div>
        </section>

        {/* Company Details Section */}
        <section className="mb-10">
          <h3 className="text-xl font-bold text-gray-900 mb-6 border-b-2 border-gray-300 pb-2">
            1.2 INFORMATIONS DÉTAILLÉES
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left Column */}
            <div className="space-y-6">
              <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-blue-500">
                <h4 className="font-semibold text-gray-800 mb-2">
                  Dénomination sociale
                </h4>
                <p className="text-gray-700 font-medium">
                  {companyInformation.CompanyName}
                </p>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-green-500">
                <h4 className="font-semibold text-gray-800 mb-2">
                  Statut juridique
                </h4>
                <Badge
                  variant="outline"
                  className="bg-white border-gray-300 text-gray-700"
                >
                  {companyInformation.CompanyType}
                </Badge>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-purple-500">
                <h4 className="font-semibold text-gray-800 mb-2">
                  Date de création
                </h4>
                <p className="text-gray-700 font-mono">
                  {formatDate(companyInformation.CompanyFounded)}
                </p>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-orange-500">
                <h4 className="font-semibold text-gray-800 mb-2">
                  Fondateur(s)
                </h4>
                <p className="text-gray-700">
                  {companyInformation.CompanyFounderName?.join(", ") ||
                    "Non spécifié"}
                </p>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-red-500">
                <h4 className="font-semibold text-gray-800 mb-2">
                  Secteur d'activité
                </h4>
                <p className="text-gray-700">
                  {companyInformation.CompanySectorOfActivity?.join(", ") ||
                    "Non spécifié"}
                </p>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-teal-500">
                <h4 className="font-semibold text-gray-800 mb-2">Site web</h4>
                <p className="text-gray-700 font-mono text-sm break-all">
                  {companyInformation.CompanyWebsite}
                </p>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-indigo-500">
                <h4 className="font-semibold text-gray-800 mb-2">Contact</h4>
                <div className="space-y-1 text-sm text-gray-700">
                  <p className="font-mono">{companyInformation.CompanyEmail}</p>
                  <p className="font-mono">{companyInformation.CompanyPhone}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Address Section */}
        <section className="mb-10">
          <h3 className="text-xl font-bold text-gray-900 mb-6 border-b-2 border-gray-300 pb-2">
            1.3 SIÈGE SOCIAL
          </h3>

          <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
            <div className="text-gray-700 leading-relaxed">
              <p className="font-medium">
                {companyInformation.CompanyAddress?.CompanyStreet}
              </p>
              <p>
                {companyInformation.CompanyAddress?.CompanyCity},{" "}
                {companyInformation.CompanyAddress?.CompanyState}
              </p>
              <p>{companyInformation.CompanyAddress?.CompanyZipCode}</p>
              <p className="font-medium">
                {companyInformation.CompanyAddress?.CompanyCountry}
              </p>
            </div>
          </div>
        </section>

        {/* ESG Performance Section */}
        {currentMetrics && (
          <section className="mb-10">
            <h3 className="text-xl font-bold text-gray-900 mb-6 border-b-2 border-gray-300 pb-2">
              1.4 PERFORMANCE ESG ACTUELLE
            </h3>

            <div className="prose prose-lg max-w-none text-gray-700 mb-6">
              <p className="text-justify">
                L'évaluation ESG (Environnementale, Sociale et de Gouvernance)
                de l'entreprise révèle les performances suivantes, mesurées
                selon les standards internationaux de reporting durable :
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center bg-emerald-50 p-6 rounded-lg border-2 border-emerald-200">
                <div className="text-3xl font-bold text-emerald-700 mb-2">
                  {currentMetrics.environment_score?.toFixed(1) || "N/A"}
                </div>
                <div className="text-sm font-medium text-emerald-600 uppercase tracking-wide">
                  Environnement
                </div>
                <div className="text-xs text-emerald-500 mt-1">/100</div>
              </div>

              <div className="text-center bg-sky-50 p-6 rounded-lg border-2 border-sky-200">
                <div className="text-3xl font-bold text-sky-700 mb-2">
                  {currentMetrics.social_score?.toFixed(1) || "N/A"}
                </div>
                <div className="text-sm font-medium text-sky-600 uppercase tracking-wide">
                  Social
                </div>
                <div className="text-xs text-sky-500 mt-1">/100</div>
              </div>

              <div className="text-center bg-purple-50 p-6 rounded-lg border-2 border-purple-200">
                <div className="text-3xl font-bold text-purple-700 mb-2">
                  {currentMetrics.governance_score?.toFixed(1) || "N/A"}
                </div>
                <div className="text-sm font-medium text-purple-600 uppercase tracking-wide">
                  Gouvernance
                </div>
                <div className="text-xs text-purple-500 mt-1">/100</div>
              </div>

              <div className="text-center bg-gray-50 p-6 rounded-lg border-2 border-gray-300">
                <div className="text-3xl font-bold text-gray-700 mb-2">
                  {currentMetrics.overall_esg_score?.toFixed(1) || "N/A"}
                </div>
                <div className="text-sm font-medium text-gray-600 uppercase tracking-wide">
                  Score Global
                </div>
                <div className="text-xs text-gray-500 mt-1">/100</div>
              </div>
            </div>

            <div className="mt-6 p-4 bg-blue-50 border-l-4 border-blue-500 rounded-r-lg">
              <p className="text-sm text-blue-800 italic">
                <strong>Note méthodologique :</strong> Les scores ESG sont
                calculés selon une méthodologie propriétaire basée sur les
                standards GRI (Global Reporting Initiative) et les
                recommandations du TCFD (Task Force on Climate-related Financial
                Disclosures).
              </p>
            </div>
          </section>
        )}

        {/* Footer */}
        <div className="mt-16 pt-6 border-t border-gray-200 text-center">
          <p className="text-xs text-gray-500">
            Chapitre 1 - Présentation de l'Entreprise | Page 2
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
