import { useGetCompany } from "@/Hooks/Service/Employee/Use-Company";
import { useViewEmployeeList } from "@/Hooks/Service/Employee/Use-Employee";
import { useViewPersonalInfo } from "@/Hooks/Service/Employee/Use-User";
import { useCompanySelection } from "@/Hooks/Utility/use-Company-Selection";
import { useAppSelector } from "@/Redux/Store";
import EmployeeProfileCard from "./Cards/Employee/employee-profile-card";
import CompanyInfoCard from "./Cards/Company/company-info-card";
import StatisticsCards from "./Cards/Statistics/statistics-cards";
import RequestsOverview from "./Overview/requests-overview";
import PageHeader from "../Header/page-header";
import { LayoutDashboard } from "lucide-react";
import ActivityChart from "./Charts/activity-chart";
import PromotionStatusChart from "./Charts/promotion-status-chart";

export default function Dashboard() {
  const { selectedCompanyId, userId } = useCompanySelection();

  // Fetch data
  const { isLoading: isLoadingUser } = useViewPersonalInfo(userId);
  const { isLoading: isLoadingCompany } = useGetCompany(
    selectedCompanyId as string
  );
  const { isLoading: isLoadingEmployees } = useViewEmployeeList(
    selectedCompanyId as string
  );

  // Get data from Redux store
  const userInfo = useAppSelector(
    (state) => state.UserInformation.userInformation
  );
  const employee = useAppSelector((state) => state.Employee.employee);
  const companyInfo = useAppSelector(
    (state) => state.CompanyInformation.companyInformation
  );

  const isLoading = isLoadingUser || isLoadingCompany || isLoadingEmployees;

  return (
    <div className="container mx-auto py-6 px-4 sm:px-6">
      <PageHeader
        title="Tableau de Bord"
        description="Aperçu de votre activité et de vos demandes"
        icon={<LayoutDashboard className="h-6 w-6" />}
      />

      {isLoading ? (
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      ) : (
        <div className="mt-6 space-y-8">
          <StatisticsCards
            companyId={selectedCompanyId as string}
            employeeId={employee?._id as string}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <EmployeeProfileCard employee={employee} userInfo={userInfo} />
            <CompanyInfoCard companyInfo={companyInfo} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <ActivityChart employeeId={employee?._id ?? ""} />
            </div>
            <div>
              <PromotionStatusChart
                companyId={selectedCompanyId ?? ""}
                employeeId={employee?._id ?? ""}
              />
            </div>
          </div>

          <RequestsOverview
            companyId={selectedCompanyId ?? ""}
            employeeId={employee?._id ?? ""}
          />
        </div>
      )}
    </div>
  );
}
