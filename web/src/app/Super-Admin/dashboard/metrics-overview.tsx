import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, Users, Building, FileCheck, UserCheck, AlertTriangle, CheckCircle } from "lucide-react"

interface MetricsOverviewProps {
  data: {
    users: { total: number; active: number; data?: any[] }
    companies: { total: number; verified: number; data?: any[] }
    documents: { total: number; validated: number; data?: any[] }
    employees: { total: number; active: number; data?: any[] }
  }
}

export function MetricsOverview({ data }: MetricsOverviewProps) {
  const userActiveRate = data.users.total > 0 ? (data.users.active / data.users.total) * 100 : 0
  const companyVerificationRate = data.companies.total > 0 ? (data.companies.verified / data.companies.total) * 100 : 0
  const documentValidationRate = data.documents.total > 0 ? (data.documents.validated / data.documents.total) * 100 : 0
  const employeeActiveRate = data.employees.total > 0 ? (data.employees.active / data.employees.total) * 100 : 0

  const metrics = [
    {
      title: "Taux d'Activation Utilisateurs",
      value: userActiveRate,
      icon: Users,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
      status: userActiveRate > 80 ? "excellent" : userActiveRate > 60 ? "good" : "warning",
    },
    {
      title: "Taux de Vérification Entreprises",
      value: companyVerificationRate,
      icon: Building,
      color: "text-green-600",
      bgColor: "bg-green-100",
      status: companyVerificationRate > 70 ? "excellent" : companyVerificationRate > 50 ? "good" : "warning",
    },
    {
      title: "Taux de Validation Documents",
      value: documentValidationRate,
      icon: FileCheck,
      color: "text-orange-600",
      bgColor: "bg-orange-100",
      status: documentValidationRate > 75 ? "excellent" : documentValidationRate > 50 ? "good" : "warning",
    },
    {
      title: "Taux d'Activité Employés",
      value: employeeActiveRate,
      icon: UserCheck,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
      status: employeeActiveRate > 85 ? "excellent" : employeeActiveRate > 70 ? "good" : "warning",
    },
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "excellent":
        return (
          <Badge variant="default" className="bg-green-500">
            <CheckCircle className="h-3 w-3 mr-1" />
            Excellent
          </Badge>
        )
      case "good":
        return (
          <Badge variant="secondary">
            <TrendingUp className="h-3 w-3 mr-1" />
            Bon
          </Badge>
        )
      case "warning":
        return (
          <Badge variant="destructive">
            <AlertTriangle className="h-3 w-3 mr-1" />
            Attention
          </Badge>
        )
      default:
        return <Badge variant="outline">N/A</Badge>
    }
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {metrics.map((metric, index) => (
        <Card key={index}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{metric.title}</CardTitle>
            <div className={`p-2 rounded-full ${metric.bgColor}`}>
              <metric.icon className={`h-4 w-4 ${metric.color}`} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metric.value.toFixed(1)}%</div>
            <Progress value={metric.value} className="mt-2" />
            <div className="flex items-center justify-between mt-2">
              {getStatusBadge(metric.status)}
              <span className="text-xs text-muted-foreground">
                {metric.value > 75 ? "Très bien" : metric.value > 50 ? "Correct" : "À améliorer"}
              </span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
