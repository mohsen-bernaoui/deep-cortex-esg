import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Users,
  Building2,
  FileText,
  UserCheck,
  TrendingUp,
  Activity,
  Eye,
  BarChart3,
  PieChart,
  Calendar,
  Layers,
} from "lucide-react"
import { StatsCard } from "./stats-card"
import { RecentActivity } from "./recent-activity"
import { QuickActions } from "./quick-actions"
import { StatsChart } from "./stats-chart"
import { UserGrowthChart } from "./user-growth-chart"
import { CompanyDistributionChart } from "./company-distribution-chart"
import { DocumentStatusChart } from "./document-status-chart"
import { ActivityHeatmap } from "./activity-heatmap"
import { DetailedDataTable } from "./detailed-data-table"
import { MetricsOverview } from "./metrics-overview"
import { PerformanceRadar } from "./performance-radar"
import { TrendAnalysis } from "./trend-analysis"
import { RoleDistributionChart } from "./role-distribution-chart"
import { DocumentSizeAnalysis } from "./document-size-analysis"
import { CompanyTimelineChart } from "./company-timeline-chart"
import { EmployeeCompanyMatrix } from "./employee-company-matrix"
import { useGetAllUsers } from "@/Hooks/Service/Super Admin/Use-Profile"
import { useGetAllCompanies } from "@/Hooks/Service/Super Admin/Use-Company"
import { useGetAllDocuments } from "@/Hooks/Service/Super Admin/Use-Company-Documents"
import { useGetAllEmployees } from "@/Hooks/Service/Super Admin/Use-Employee"
import { DashboardSkeleton } from "./dashboard-skeleton"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function DashboardOverview() {
  const { data: usersData, isLoading: usersLoading } = useGetAllUsers({
    page: 1,
    limit: 1000,
  })
  const { data: companiesData, isLoading: companiesLoading } = useGetAllCompanies({ page: 1, limit: 1000 })
  const { data: documentsData, isLoading: documentsLoading } = useGetAllDocuments({ page: 1, limit: 1000 })
  const { data: employeesData, isLoading: employeesLoading } = useGetAllEmployees({ page: 1, limit: 1000 })

  const isLoading = usersLoading || companiesLoading || documentsLoading || employeesLoading

  if (isLoading) {
    return <DashboardSkeleton />
  }

  // Calculate statistics
  const totalUsers = usersData?.totalUsers ?? 0
  const activeUsers = usersData?.data?.filter((user: any) => user.User.Active)?.length ?? 0
  const totalCompanies = companiesData?.data?.length ?? 0
  const verifiedCompanies = companiesData?.data?.filter((company: any) => company.Verified)?.length ?? 0
  const totalDocuments = documentsData?.data?.length ?? 0
  const validatedDocuments = documentsData?.data?.filter((doc: any) => doc.Validated)?.length ?? 0
  const totalEmployees = employeesData?.data?.length ?? 0
  const activeEmployees = employeesData?.data?.filter((emp: any) => emp.Employee.Active)?.length ?? 0

  // Calculate trends
  const userGrowth = totalUsers > 0 ? ((activeUsers / totalUsers) * 100).toFixed(1) : "0"
  const companyVerificationRate = totalCompanies > 0 ? ((verifiedCompanies / totalCompanies) * 100).toFixed(1) : "0"
  const documentValidationRate = totalDocuments > 0 ? ((validatedDocuments / totalDocuments) * 100).toFixed(1) : "0"
  const employeeActivityRate = totalEmployees > 0 ? ((activeEmployees / totalEmployees) * 100).toFixed(1) : "0"

  const dashboardData = {
    users: { total: totalUsers, active: activeUsers, data: usersData?.data },
    companies: { total: totalCompanies, verified: verifiedCompanies, data: companiesData?.data },
    documents: { total: totalDocuments, validated: validatedDocuments, data: documentsData?.data },
    employees: { total: totalEmployees, active: activeEmployees, data: employeesData?.data },
  }

  return (
    <div className="flex flex-1 flex-col gap-6 p-6">
      {/* Vue d'ensemble des métriques */}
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
          trend={Number.parseFloat(companyVerificationRate) > 50 ? "up" : "down"}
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

      {/* Métriques avancées */}
      <MetricsOverview data={dashboardData} />

      {/* Onglets pour organiser les vues */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="overview" className="flex items-center gap-2">
            <Eye className="h-4 w-4" />
            Vue d'ensemble
          </TabsTrigger>
          <TabsTrigger value="analytics" className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4" />
            Analytiques
          </TabsTrigger>
          <TabsTrigger value="distribution" className="flex items-center gap-2">
            <PieChart className="h-4 w-4" />
            Distribution
          </TabsTrigger>
          <TabsTrigger value="trends" className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4" />
            Tendances
          </TabsTrigger>
          <TabsTrigger value="activity" className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            Activité
          </TabsTrigger>
          <TabsTrigger value="advanced" className="flex items-center gap-2">
            <Layers className="h-4 w-4" />
            Avancé
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <Card className="col-span-4">
              <CardHeader>
                <CardTitle>Statistiques Détaillées</CardTitle>
                <CardDescription>Répartition des données par catégorie</CardDescription>
              </CardHeader>
              <CardContent>
                <StatsChart data={dashboardData} />
              </CardContent>
            </Card>

            <Card className="col-span-3">
              <CardHeader>
                <CardTitle>Actions Rapides</CardTitle>
                <CardDescription>Raccourcis vers les tâches courantes</CardDescription>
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
                <CardDescription>Dernières actions effectuées sur la plateforme</CardDescription>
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
                      <span className="text-sm font-medium">Taux de Vérification</span>
                    </div>
                    <span className="text-sm font-bold">{companyVerificationRate}%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <TrendingUp className="h-4 w-4 text-green-500" />
                      <span className="text-sm font-medium">Documents Validés</span>
                    </div>
                    <span className="text-sm font-bold">{documentValidationRate}%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Users className="h-4 w-4 text-purple-500" />
                      <span className="text-sm font-medium">Utilisateurs Actifs</span>
                    </div>
                    <span className="text-sm font-bold">{userGrowth}%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2">
            <UserGrowthChart data={dashboardData.users} />
            <PerformanceRadar data={dashboardData} />
          </div>
          <DetailedDataTable data={dashboardData} />
        </TabsContent>

        <TabsContent value="distribution" className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2">
            <CompanyDistributionChart data={dashboardData.companies} />
            <RoleDistributionChart data={dashboardData.users} />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <DocumentStatusChart data={dashboardData.documents} />
            <DocumentSizeAnalysis data={dashboardData.documents} />
          </div>
        </TabsContent>

        <TabsContent value="trends" className="space-y-6">
          <TrendAnalysis data={dashboardData} />
          <CompanyTimelineChart data={dashboardData.companies} />
        </TabsContent>

        <TabsContent value="activity" className="space-y-6">
          <ActivityHeatmap data={dashboardData} />
        </TabsContent>

        <TabsContent value="advanced" className="space-y-6">
          <EmployeeCompanyMatrix employeeData={dashboardData.employees} companyData={dashboardData.companies} />
        </TabsContent>
      </Tabs>
    </div>
  )
}
