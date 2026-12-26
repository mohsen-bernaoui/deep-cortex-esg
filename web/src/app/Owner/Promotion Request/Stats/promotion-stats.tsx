import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PieChart, CheckCircle, ArrowUpRight, XCircle } from "lucide-react";

interface PromotionStatsProps {
  pendingCount: number;
  approvedCount: number;
  rejectedCount: number;
  totalCount: number;
}

export function PromotionStats({
  pendingCount,
  approvedCount,
  rejectedCount,
  totalCount,
}: PromotionStatsProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Répartition des demandes</CardTitle>
          <CardDescription>Statut des demandes de promotion</CardDescription>
        </CardHeader>
        <CardContent className="flex justify-center items-center h-64">
          <div className="flex items-center justify-around w-full max-w-md">
            <div className="flex flex-col items-center">
              <div className="relative w-24 h-24 rounded-full bg-yellow-100 flex items-center justify-center">
                <span className="text-xl font-bold text-yellow-700">
                  {pendingCount}
                </span>
                <div className="absolute -top-2 -right-2 bg-yellow-500 rounded-full p-2">
                  <ArrowUpRight className="h-4 w-4 text-white" />
                </div>
              </div>
              <span className="mt-2 text-sm font-medium">En attente</span>
            </div>

            <div className="flex flex-col items-center">
              <div className="relative w-24 h-24 rounded-full bg-green-100 flex items-center justify-center">
                <span className="text-xl font-bold text-green-700">
                  {approvedCount}
                </span>
                <div className="absolute -top-2 -right-2 bg-green-500 rounded-full p-2">
                  <CheckCircle className="h-4 w-4 text-white" />
                </div>
              </div>
              <span className="mt-2 text-sm font-medium">Approuvées</span>
            </div>

            <div className="flex flex-col items-center">
              <div className="relative w-24 h-24 rounded-full bg-red-100 flex items-center justify-center">
                <span className="text-xl font-bold text-red-700">
                  {rejectedCount}
                </span>
                <div className="absolute -top-2 -right-2 bg-red-500 rounded-full p-2">
                  <XCircle className="h-4 w-4 text-white" />
                </div>
              </div>
              <span className="mt-2 text-sm font-medium">Rejetées</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Statistiques</CardTitle>
          <CardDescription>Aperçu des demandes de promotion</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <PieChart className="h-5 w-5 text-muted-foreground mr-2" />
                <span className="text-sm font-medium">Taux d'approbation</span>
              </div>
              <span className="text-sm font-bold">
                {totalCount
                  ? Math.round((approvedCount / totalCount) * 100)
                  : 0}
                %
              </span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <ArrowUpRight className="h-5 w-5 text-muted-foreground mr-2" />
                <span className="text-sm font-medium">En attente</span>
              </div>
              <span className="text-sm font-bold">{pendingCount}</span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <CheckCircle className="h-5 w-5 text-muted-foreground mr-2" />
                <span className="text-sm font-medium">Employés promus</span>
              </div>
              <span className="text-sm font-bold">{approvedCount}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
