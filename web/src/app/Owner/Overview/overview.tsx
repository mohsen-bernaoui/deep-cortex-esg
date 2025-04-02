import { Edit, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import StatCards from "./StatCard";
import CompanyInfoCard from "./CompanyInfoCard";
import JoinRequestsCard from "./JoinRequestsCard";
import { useCompanySelection } from "@/Hooks/Utility/use-Company-Selection";

import { CompanyInformation } from "@/Types/Company/Company Information/Company Information";

export default function DashboardOverview() {
  const { selectedCompanyId, userId } = useCompanySelection();

  const companyInfo = useSelector(
    (state) => state.CompanyInformation.companyInformation
  );
  const company = useSelector((state) => state.Company.company);
  const verificationDocuments = useSelector(
    (state) => state.VerificationDocuments.documents
  );
  const [selectedCompany, setSelectedCompany] =
    useState<CompanyInformation | null>(null);

  useEffect(() => {
    if (companyInfo) {
      setSelectedCompany(companyInfo);
    }
  }, [companyInfo]);

  if (!selectedCompany) {
    return <div>Loading...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Tableau de bord</h1>
          <p className="text-muted-foreground">
            Vue d'ensemble de {selectedCompany.CompanyName}
          </p>
        </div>
        <div className="mt-4 md:mt-0 flex gap-2">
          <Button variant="outline">
            <FileText className="mr-2 h-4 w-4" />
            Exporter
          </Button>
          <Button className="bg-green-500">
            <Edit className="mr-2 h-4 w-4" />
            Modifier l'entreprise
          </Button>
        </div>
      </div>

      <CompanyInfoCard
        companyInfo={companyInfo}
        company={company}
        verificationDocuement={verificationDocuments}
      />

      <StatCards company={company} />

      <JoinRequestsCard CompanyId={selectedCompanyId ?? ""} />
    </div>
  );
}
