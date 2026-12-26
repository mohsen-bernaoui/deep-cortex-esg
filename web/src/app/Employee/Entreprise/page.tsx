import { useGetCompany } from "@/Hooks/Service/Employee/Use-Company";
import { useViewEmployeeList } from "@/Hooks/Service/Employee/Use-Employee";
import { useCompanySelection } from "@/Hooks/Utility/use-Company-Selection";
import { useAppSelector } from "@/Redux/Store";
import EmployeesList from "./List/employees-list";
import { Building2 } from "lucide-react";
import PageHeader from "../Header/page-header";
import CompanyDetailView from "./Details/company-details";
import CompanyStats from "./Stats/company-stats";
import CompanySocialLinks from "./Social/company-social-links";

export default function CompanyPage() {
  const { selectedCompanyId } = useCompanySelection();

  const { isLoading: isLoadingCompany } = useGetCompany(
    selectedCompanyId ?? ""
  );
  const { data: employeesData, isLoading: isLoadingEmployees } =
    useViewEmployeeList(selectedCompanyId ?? "");

  const companyInfo = useAppSelector(
    (state) => state.CompanyInformation.companyInformation
  );

  const isLoading = isLoadingCompany || isLoadingEmployees;

  return (
    <div className="container mx-auto py-6 px-4 sm:px-6">
      <PageHeader
        title="Profil de l'Entreprise"
        description="Informations détaillées sur votre entreprise et ses employés"
        icon={<Building2 className="h-6 w-6" />}
      />

      {isLoading ? (
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      ) : (
        <div className="mt-6 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <CompanyDetailView companyInfo={companyInfo} />
            </div>

            <div className="space-y-6">
              <CompanyStats
                companyInfo={companyInfo}
                employeesCount={employeesData?.length || 0}
              />
              <CompanySocialLinks companyInfo={companyInfo} />
            </div>
          </div>

          <div className="mt-8">
            <h2 className="text-2xl font-bold mb-4">Employés</h2>
            <EmployeesList employees={employeesData || []} />
          </div>
        </div>
      )}
    </div>
  );
}
