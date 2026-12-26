import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Building, ArrowRight } from "lucide-react";
import type { Company } from "@/Types/Company/Company";
import type { CompanyInformation } from "@/Types/Company/Company Information/Company Information";
import type { JoinRequest } from "@/Types/Company/Company Request/Join Request";
import { useJoinCompany } from "@/Hooks/Service/Pending/Use-Pending";
import JoinCompanyModal from "./Modal/join-company-modal";
import CompanyDetailModal from "./Modal/company-detail-modal";
import { AvailableCompaniesSkeleton } from "../Skeleton/available-companies-skeleton";

interface AvailableCompaniesProps {
  readonly userId: string;
  readonly joinRequests: JoinRequest[];
  readonly companyInfoMap: Record<string, CompanyInformation>;
  readonly companyInfoByCompanyIdMap: Record<string, CompanyInformation>;
  readonly companies: Company[];
}

export default function AvailableCompanies({
  userId,
  joinRequests,
  companyInfoMap,
  companyInfoByCompanyIdMap,
  companies,
}: AvailableCompaniesProps) {
  const { mutate: joinCompany, isLoading: isJoining } = useJoinCompany(userId);

  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
  const [selectedCompanyInfo, setSelectedCompanyInfo] =
    useState<CompanyInformation | null>(null);
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

  if (isJoining) {
    return <AvailableCompaniesSkeleton />;
  }

  // Filter companies that the user hasn't requested to join
  const availableCompanies = companies.filter(
    (company) =>
      !joinRequests.some(
        (request) =>
          request.CompanyId === company._id && request.Status === "pending"
      )
  );

  const getCompanyInfo = (company: Company): CompanyInformation | null => {
    let companyInfo = null;

    // Try to get company info from the company's CompanyInformation reference
    if (company.CompanyInformation) {
      companyInfo = companyInfoMap[company.CompanyInformation.toString()];
    }

    // If not found, try to get it directly by company ID
    if (!companyInfo && company._id) {
      companyInfo = companyInfoByCompanyIdMap[company._id];
    }

    return companyInfo;
  };

  const handleViewCompanyDetails = (company: Company) => {
    setSelectedCompany(company);
    const companyInfo = getCompanyInfo(company);
    if (companyInfo) {
      setSelectedCompanyInfo(companyInfo);
      setIsDetailModalOpen(true);
    }
  };

  const handleJoinCompany = () => {
    setIsDetailModalOpen(false);
    setIsJoinModalOpen(true);
  };

  const handleSubmitJoinRequest = (data: {
    companyId: string;
    occupation: string;
    linkedInProfile: string;
    userDescription: string;
    companyEmail?: string;
  }) => {
    joinCompany(data);
    setIsJoinModalOpen(false);
  };

  return (
    <div>
      <h3 className="text-xl font-semibold mb-4">Entreprises Disponibles</h3>
      {availableCompanies.length === 0 ? (
        <Card className="bg-muted">
          <CardContent className="py-8 text-center">
            <p>Aucune entreprise disponible pour adhésion.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {availableCompanies.map((company) => {
            const companyInfo = getCompanyInfo(company);

            return (
              <Card
                key={company._id}
                className="hover:shadow-md transition-shadow"
              >
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Building className="text-primary" size={20} />
                    <CardTitle className="text-lg">
                      {companyInfo?.CompanyName ?? "Entreprise"}
                    </CardTitle>
                  </div>
                  <CardDescription>
                    {company.Employees.length} employé(s) •{" "}
                    {company.Verified ? "Vérifiée" : "Non vérifiée"}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {companyInfo && (
                    <>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {companyInfo.CompanyDescription ||
                          "Aucune description disponible."}
                      </p>
                      <div className="mt-2">
                        <p className="text-xs text-muted-foreground">
                          {companyInfo.CompanySectorOfActivity.join(", ")}
                        </p>
                      </div>
                    </>
                  )}
                </CardContent>
                <CardFooter className="flex justify-between">
                  <Button
                    variant="outline"
                    onClick={() => handleViewCompanyDetails(company)}
                  >
                    Détails
                  </Button>
                  <Button
                    className="flex items-center justify-center gap-2"
                    onClick={() => {
                      setSelectedCompany(company);
                      const info = getCompanyInfo(company);
                      if (info) {
                        setSelectedCompanyInfo(info);
                        setIsJoinModalOpen(true);
                      }
                    }}
                  >
                    <span>Rejoindre</span>
                    <ArrowRight size={16} />
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      )}

      {/* Company Detail Modal */}
      {selectedCompany && selectedCompanyInfo && (
        <CompanyDetailModal
          company={selectedCompany}
          companyInfo={selectedCompanyInfo}
          isOpen={isDetailModalOpen}
          onClose={() => setIsDetailModalOpen(false)}
          onJoin={handleJoinCompany}
        />
      )}

      {/* Join Company Modal */}
      {isJoinModalOpen && selectedCompany && selectedCompanyInfo && (
        <JoinCompanyModal
          company={selectedCompany}
          companyInfo={selectedCompanyInfo}
          isOpen={isJoinModalOpen}
          onClose={() => setIsJoinModalOpen(false)}
          onSubmit={handleSubmitJoinRequest}
        />
      )}
    </div>
  );
}
