import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useGetProfile } from "@/Hooks/Service/Pending/Use-User";
import { useGetAvailableCompanies } from "@/Hooks/Service/Pending/Use-Company";
import { UserId } from "@/LocalStorageUtils/Local Storage Utils";
import type { User } from "@/Types/User/User";
import type { Company } from "@/Types/Company/Company";
import type { CompanyInformation } from "@/Types/Company/Company Information/Company Information";
import type { JoinRequest } from "@/Types/Company/Company Request/Join Request";
import JoinRequests from "./Join Requests/join-requests";
import AvailableCompanies from "./Available Companies/available-companies";
import { CompanySelectionSkeleton } from "./Skeleton/company-selection-skeleton";
import { useViewRequest } from "@/Hooks/Service/Pending/Use-Pending";

export default function CompanySelectionPage() {
  const navigate = useNavigate();
  const userId = UserId() as string;

  // Fetch user profile
  const {
    data: userData,
    isLoading: userLoading,
    isError: userError,
  } = useGetProfile(userId);

  // Fetch available companies
  const {
    data: availableCompaniesData,
    isLoading: companiesLoading,
    isError: companiesError,
  } = useGetAvailableCompanies();

  // Fetch user's join requests
  const {
    data: joinRequestData,
    isLoading: joinRequestLoading,
    isError: joinRequestError,
  } = useViewRequest(userId);

  const [user, setUser] = useState<User | null>(null);
  const [joinRequests, setJoinRequests] = useState<JoinRequest[]>([]);
  const [companyInfoMap, setCompanyInfoMap] = useState<
    Record<string, CompanyInformation>
  >({});
  const [companyInfoByCompanyIdMap, setCompanyInfoByCompanyIdMap] = useState<
    Record<string, CompanyInformation>
  >({});
  // Refetch join requests function to update after cancellation
  const refetchJoinRequests = () => {
    if (joinRequestData && joinRequestData.JoinRequest) {
      const requests = Array.isArray(joinRequestData.JoinRequest)
        ? joinRequestData.JoinRequest
        : [joinRequestData.JoinRequest];

      setJoinRequests(requests.filter((req) => req && req._id));
    }
  };
  useEffect(() => {
    if (userData) {
      setUser(userData.User);
    }

    if (joinRequestData && joinRequestData.JoinRequest) {
      // Handle the array of join requests
      const requests = Array.isArray(joinRequestData.JoinRequest)
        ? joinRequestData.JoinRequest
        : [joinRequestData.JoinRequest];

      setJoinRequests(requests.filter((req) => req && req._id));
    }

    if (availableCompaniesData && availableCompaniesData.Company) {
      // Process company data from the API response
      const companies = availableCompaniesData.Company;

      // Create maps for company information lookup
      const infoMap: Record<string, CompanyInformation> = {};
      const infoByCompanyIdMap: Record<string, CompanyInformation> = {};

      // Each item in Company array has company and companyInfo properties
      companies.forEach(
        (item: { company: Company; companyInfo: CompanyInformation }) => {
          if (item.companyInfo && item.companyInfo._id) {
            infoMap[item.companyInfo._id] = item.companyInfo;
          }

          // Also map by CompanyId for easier lookup
          if (item.company && item.company._id && item.companyInfo) {
            infoByCompanyIdMap[item.company._id] = item.companyInfo;
          }
        }
      );

      setCompanyInfoMap(infoMap);
      setCompanyInfoByCompanyIdMap(infoByCompanyIdMap);
    }

    // Map company information from join request data
    if (joinRequestData && joinRequestData.CompanyInformation) {
      const companyInfos = Array.isArray(joinRequestData.CompanyInformation)
        ? joinRequestData.CompanyInformation
        : [joinRequestData.CompanyInformation];

      const infoByCompanyIdMap: Record<string, CompanyInformation> = {
        ...companyInfoByCompanyIdMap,
      };

      companyInfos.forEach((info) => {
        if (info && info.CompanyId) {
          infoByCompanyIdMap[info.CompanyId] = info;
        }
      });

      setCompanyInfoByCompanyIdMap(infoByCompanyIdMap);
    }
  }, [userData, joinRequestData, availableCompaniesData]);

  const isLoading = userLoading || companiesLoading || joinRequestLoading;
  const hasError = userError || companiesError || joinRequestError;

  if (isLoading) {
    return <CompanySelectionSkeleton />;
  }

  if (hasError) {
    return (
      <div className="container mx-auto py-8">
        <div className="p-8 text-center">
          <h2 className="text-xl font-semibold mb-4">Erreur de chargement</h2>
          <p className="text-muted-foreground">
            Une erreur s&apos;est produite lors du chargement des données.
            Veuillez rafraîchir la page ou réessayer plus tard.
          </p>
          <Button onClick={() => window.location.reload()} className="mt-4">
            Rafraîchir
          </Button>
        </div>
      </div>
    );
  }

  // Extract companies from the API response
  const companies =
    availableCompaniesData?.Company?.map(
      (item: { company: Company }) => item.company
    ) || [];

  return (
    <div className="container mx-auto py-8">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold">Gestion des Entreprises</h2>
        <Button
          onClick={() => navigate("/pending/add-company")}
          className="flex items-center gap-2"
        >
          <Plus size={16} />
          <span>Créer une Entreprise</span>
        </Button>
      </div>

      {/* User's Join Requests */}
      <JoinRequests
        userId={userId}
        companies={companies}
        companyInfoMap={companyInfoMap}
        companyInfoByCompanyIdMap={companyInfoByCompanyIdMap}
        joinRequests={joinRequests}
        refetchJoinRequests={refetchJoinRequests}
      />

      {/* Available Companies */}
      <AvailableCompanies
        userId={userId}
        joinRequests={joinRequests}
        companyInfoMap={companyInfoMap}
        companyInfoByCompanyIdMap={companyInfoByCompanyIdMap}
        companies={companies}
      />
    </div>
  );
}
