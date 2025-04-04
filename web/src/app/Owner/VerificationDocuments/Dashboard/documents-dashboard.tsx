import { useMemo } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FileText, CheckCircle, Clock, FileArchive } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { VerificationDocument } from "@/Types/Company/Documents/Verification Document";

interface DocumentsDashboardProps {
  documents: VerificationDocument[];
}

export default function DocumentsDashboard({
  documents,
}: DocumentsDashboardProps) {
  const stats = useMemo(() => {
    const totalDocuments = documents.length;
    const validatedDocuments = documents.filter((doc) => doc.Validated).length;
    const pendingDocuments = totalDocuments - validatedDocuments;

    // Documents par catégorie
    const categoryCounts = documents.reduce((acc, doc) => {
      const category = doc.Category.split(" & ")[0];
      acc[category] = (acc[category] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    // Documents par type
    const typeCounts = documents.reduce((acc, doc) => {
      acc[doc.Type] = (acc[doc.Type] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    // Documents par mois (6 derniers mois)
    const now = new Date();
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(now.getMonth() - 5);

    const monthlyData: Record<string, number> = {};

    for (let i = 0; i < 6; i++) {
      const date = new Date();
      date.setMonth(now.getMonth() - i);
      const monthYear = `${date.getMonth() + 1}/${date.getFullYear()}`;
      monthlyData[monthYear] = 0;
    }

    documents.forEach((doc) => {
      const date = new Date(doc.createdAt);
      const monthYear = `${date.getMonth() + 1}/${date.getFullYear()}`;
      if (date >= sixMonthsAgo && monthlyData[monthYear] !== undefined) {
        monthlyData[monthYear] = (monthlyData[monthYear] || 0) + 1;
      }
    });

    return {
      totalDocuments,
      validatedDocuments,
      pendingDocuments,
      validatedPercentage:
        totalDocuments > 0
          ? Math.round((validatedDocuments / totalDocuments) * 100)
          : 0,
      categoryCounts,
      typeCounts,
      monthlyData,
    };
  }, [documents]);

  const getTopCategories = () => {
    return Object.entries(stats.categoryCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3);
  };

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Documents</CardTitle>
          <FileText className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.totalDocuments}</div>
          <p className="text-xs text-muted-foreground">Documents téléversés</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">
            Documents Validés
          </CardTitle>
          <CheckCircle className="h-4 w-4 text-green-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.validatedDocuments}</div>
          <div className="flex items-center">
            <Badge variant="outline" className="bg-green-50">
              {stats.validatedPercentage}% du total
            </Badge>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">En Attente</CardTitle>
          <Clock className="h-4 w-4 text-amber-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.pendingDocuments}</div>
          <p className="text-xs text-muted-foreground">
            Documents en attente de validation
          </p>
        </CardContent>
      </Card>

      <Card className="md:col-span-2">
        <CardHeader>
          <CardTitle>Répartition par Catégorie</CardTitle>
          <CardDescription>
            Distribution des documents par catégorie
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {Object.entries(stats.categoryCounts).map(([category, count]) => (
              <div key={category} className="flex items-center">
                <div className="w-full">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium">{category}</span>
                    <span className="text-sm text-muted-foreground">
                      {count} documents
                    </span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2.5">
                    <div
                      className="bg-primary h-2.5 rounded-full"
                      style={{
                        width: `${Math.min(
                          100,
                          (count / stats.totalDocuments) * 100
                        )}%`,
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Types de Fichiers</CardTitle>
          <CardDescription>Distribution par format</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {Object.entries(stats.typeCounts).map(([type, count]) => (
              <div key={type} className="flex items-center justify-between">
                <div className="flex items-center">
                  {type === "PDF" ? (
                    <FileText className="h-4 w-4 mr-2 text-red-500" />
                  ) : type === "Word" ? (
                    <FileText className="h-4 w-4 mr-2 text-blue-500" />
                  ) : (
                    <FileArchive className="h-4 w-4 mr-2" />
                  )}
                  <span>{type}</span>
                </div>
                <Badge variant="outline">{count}</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="md:col-span-3">
        <CardHeader>
          <CardTitle>Activité Récente</CardTitle>
          <CardDescription>
            Documents téléversés au cours des 6 derniers mois
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[200px] flex items-end justify-between gap-2">
            {Object.entries(stats.monthlyData)
              .sort((a, b) => {
                const [aMonth, aYear] = a[0].split("/").map(Number);
                const [bMonth, bYear] = b[0].split("/").map(Number);
                return aYear - bYear || aMonth - bMonth;
              })
              .map(([monthYear, count]) => {
                const [month, year] = monthYear.split("/");
                const monthNames = [
                  "Jan",
                  "Fév",
                  "Mar",
                  "Avr",
                  "Mai",
                  "Juin",
                  "Juil",
                  "Août",
                  "Sep",
                  "Oct",
                  "Nov",
                  "Déc",
                ];
                const monthName = monthNames[Number.parseInt(month) - 1];
                const maxValue = Math.max(...Object.values(stats.monthlyData));
                const height = maxValue > 0 ? (count / maxValue) * 100 : 0;

                return (
                  <div key={monthYear} className="flex flex-col items-center">
                    <div
                      className="w-12 bg-primary rounded-t-md"
                      style={{ height: `${Math.max(10, height)}%` }}
                    ></div>
                    <div className="text-xs text-muted-foreground mt-1">
                      {monthName}
                    </div>
                  </div>
                );
              })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
