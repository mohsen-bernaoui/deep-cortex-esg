import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Users,
  Building2,
  FileText,
  UserCheck,
  TrendingUp,
  Activity,
} from "lucide-react";
import { StatsCard } from "./stats-card";
import { RecentActivity } from "./recent-activity";
import { QuickActions } from "./quick-actions";
import { StatsChart } from "./stats-chart";
import { useGetAllUsers } from "@/Hooks/Service/Super Admin/Use-Profile";
import { useGetAllCompanies } from "@/Hooks/Service/Super Admin/Use-Company";
import { useGetAllDocuments } from "@/Hooks/Service/Super Admin/Use-Company-Documents";
import { useGetAllEmployees } from "@/Hooks/Service/Super Admin/Use-Employee";
import { DashboardSkeleton } from "./dashboard-skeleton";

export default function DashboardOverview() {
  const { data: usersData, isLoading: usersLoading } = useGetAllUsers({
    page: 1,
    limit: 1000,
  });
  const { data: companiesData, isLoading: companiesLoading } =
    useGetAllCompanies({ page: 1, limit: 1000 });
  const { data: documentsData, isLoading: documentsLoading } =
    useGetAllDocuments({ page: 1, limit: 1000 });
  const { data: employeesData, isLoading: employeesLoading } =
    useGetAllEmployees({ page: 1, limit: 1000 });

  const isLoading =
    usersLoading || companiesLoading || documentsLoading || employeesLoading;

  if (isLoading) {
    return <DashboardSkeleton />;
  }

  // Calculate statistics
  const totalUsers = usersData?.totalUsers ?? 0;
  const activeUsers =
    usersData?.data?.filter((user: any) => user.User.Active)?.length ?? 0;
  const totalCompanies = companiesData?.data?.length ?? 0;
  const verifiedCompanies =
    companiesData?.data?.filter((company: any) => company.Verified)?.length ??
    0;
  const totalDocuments = documentsData?.data?.length ?? 0;
  const validatedDocuments =
    documentsData?.data?.filter((doc: any) => doc.Validated)?.length ?? 0;
  const totalEmployees = employeesData?.data?.length ?? 0;
  const activeEmployees =
    employeesData?.data?.filter((emp: any) => emp.Employee.Active)?.length ?? 0;

  // Calculate trends (mock calculation for demo)
  const userGrowth =
    totalUsers > 0 ? ((activeUsers / totalUsers) * 100).toFixed(1) : "0";
  const companyVerificationRate =
    totalCompanies > 0
      ? ((verifiedCompanies / totalCompanies) * 100).toFixed(1)
      : "0";
  const documentValidationRate =
    totalDocuments > 0
      ? ((validatedDocuments / totalDocuments) * 100).toFixed(1)
      : "0";
  const employeeActivityRate =
    totalEmployees > 0
      ? ((activeEmployees / totalEmployees) * 100).toFixed(1)
      : "0";

  return (
    <div className="flex flex-1 flex-col gap-4">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Utilisateurs Totaux"
          value={totalUsers.toString()}
          description={`${userGrowth}% d'utilisateurs actifs`}
          icon={Users}
          trend="up"
        />
        <StatsCard
          title="Entreprises"
          value={totalCompanies.toString()}
          description={`${companyVerificationRate}% vérifiées`}
          icon={Building2}
          trend={
            Number.parseFloat(companyVerificationRate) > 50 ? "up" : "down"
          }
        />
        <StatsCard
          title="Documents"
          value={totalDocuments.toString()}
          description={`${documentValidationRate}% validés`}
          icon={FileText}
          trend={Number.parseFloat(documentValidationRate) > 70 ? "up" : "down"}
        />
        <StatsCard
          title="Employés"
          value={totalEmployees.toString()}
          description={`${employeeActivityRate}% actifs`}
          icon={UserCheck}
          trend={Number.parseFloat(employeeActivityRate) > 80 ? "up" : "down"}
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Statistiques Détaillées</CardTitle>
            <CardDescription>
              Répartition des données par catégorie
            </CardDescription>
          </CardHeader>
          <CardContent>
            <StatsChart
              data={{
                users: { total: totalUsers, active: activeUsers },
                companies: {
                  total: totalCompanies,
                  verified: verifiedCompanies,
                },
                documents: {
                  total: totalDocuments,
                  validated: validatedDocuments,
                },
                employees: { total: totalEmployees, active: activeEmployees },
              }}
            />
          </CardContent>
        </Card>

        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Actions Rapides</CardTitle>
            <CardDescription>
              Raccourcis vers les tâches courantes
            </CardDescription>
          </CardHeader>
          <CardContent>
            <QuickActions />
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Activité Récente</CardTitle>
            <CardDescription>
              Dernières actions effectuées sur la plateforme
            </CardDescription>
          </CardHeader>
          <CardContent>
            <RecentActivity />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Métriques de Performance</CardTitle>
            <CardDescription>Indicateurs clés de performance</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Activity className="h-4 w-4 text-blue-500" />
                  <span className="text-sm font-medium">
                    Taux de Vérification
                  </span>
                </div>
                <span className="text-sm font-bold">
                  {companyVerificationRate}%
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <TrendingUp className="h-4 w-4 text-green-500" />
                  <span className="text-sm font-medium">Documents Validés</span>
                </div>
                <span className="text-sm font-bold">
                  {documentValidationRate}%
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Users className="h-4 w-4 text-purple-500" />
                  <span className="text-sm font-medium">
                    Utilisateurs Actifs
                  </span>
                </div>
                <span className="text-sm font-bold">{userGrowth}%</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
