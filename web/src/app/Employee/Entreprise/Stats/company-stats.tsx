import type { CompanyInformation } from "@/Types/Company/Company Information/Company Information";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Calendar, Building, Award } from "lucide-react";

interface CompanyStatsProps {
  companyInfo: CompanyInformation | null;
  employeesCount: number;
}

export default function CompanyStats({
  companyInfo,
  employeesCount,
}: CompanyStatsProps) {
  if (!companyInfo) return null;

  const companyAge =
    new Date().getFullYear() -
    new Date(companyInfo.CompanyFounded).getFullYear();

  const stats = [
    {
      title: "Employés",
      value: employeesCount,
      icon: Users,
      color: "text-blue-500",
    },
    {
      title: "Années d'activité",
      value: companyAge,
      icon: Calendar,
      color: "text-green-500",
    },
    {
      title: "Type",
      value: companyInfo.CompanyType,
      icon: Building,
      color: "text-purple-500",
    },
    {
      title: "Secteurs",
      value: companyInfo.CompanySectorOfActivity.length,
      icon: Award,
      color: "text-amber-500",
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Statistiques</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="flex flex-col items-center p-3 rounded-lg border"
            >
              <stat.icon className={`h-8 w-8 mb-2 ${stat.color}`} />
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="text-xs text-muted-foreground">{stat.title}</div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
