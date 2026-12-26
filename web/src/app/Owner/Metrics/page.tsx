import { useState } from "react";
import { useCompanySelection } from "@/Hooks/Utility/use-Company-Selection";
import { useCompanyMetrics, useExportMetrics } from "@/Hooks/Service/Owner/Use-company-Metrics";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  BarChart,
  LineChart,
  PieChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  Bar,
  Line,
  Pie,
  ResponsiveContainer,
} from "recharts";
import {
  ArrowUpIcon,
  ArrowDownIcon,
  Users,
  Building,
  FileText,
  CheckCircle2,
  Download,
} from "lucide-react";
import MetricsSkeleton from "./Skeleton/metrics-skeleton";

const periods = ["7j", "30j", "90j", "1an"] as const;

export default function MetricsPage() {
  const { selectedCompanyId, isLoading: isCompanyLoading } =
    useCompanySelection();
  const [selectedPeriod, setSelectedPeriod] =
    useState<(typeof periods)[number]>("30j");
  const { data: metrics, isLoading: isMetricsLoading } = useCompanyMetrics(
    selectedCompanyId,
    selectedPeriod
  );
  const { mutate: exportMetrics, isLoading: isExporting } = useExportMetrics();

  const isLoading = isCompanyLoading || isMetricsLoading;

  const handleExport = (format: "csv" | "pdf" | "excel") => {
    if (!selectedCompanyId) return;
    exportMetrics({ companyId: selectedCompanyId, period: selectedPeriod, format });
  };

  if (isCompanyLoading) {
    return <MetricsSkeleton />;
  }

  return (
    <div className="container mx-auto py-8 px-4 md:px-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Métriques de l'entreprise
          </h1>
          <p className="text-muted-foreground mt-1">
            Suivez les performances et les indicateurs clés de votre entreprise
          </p>
        </div>

        <div className="flex items-center gap-2 mt-4 md:mt-0">
          <Select
            value={selectedPeriod}
            onValueChange={(value) =>
              setSelectedPeriod(value as (typeof periods)[number])
            }
          >
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Période" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7j">7 derniers jours</SelectItem>
              <SelectItem value="30j">30 derniers jours</SelectItem>
              <SelectItem value="90j">90 derniers jours</SelectItem>
              <SelectItem value="1an">12 derniers mois</SelectItem>
            </SelectContent>
          </Select>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" disabled={isExporting || !selectedCompanyId}>
                <Download className="h-4 w-4 mr-2" />
                {isExporting ? "Export..." : "Exporter"}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => handleExport("csv")}>
                Exporter en CSV
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleExport("pdf")}>
                Exporter en PDF
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleExport("excel")}>
                Exporter en Excel
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-6">
        {isMetricsLoading ? (
          <>
            {Array.from({ length: 4 }).map((_, i) => (
              <Card key={i}>
                <CardHeader className="pb-2">
                  <CardDescription>
                    <Skeleton className="h-4 w-[100px]" />
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-8 w-[120px] mb-2" />
                  <Skeleton className="h-4 w-[80px]" />
                </CardContent>
              </Card>
            ))}
          </>
        ) : (
          <>
            <Card>
              <CardHeader className="pb-2">
                <CardDescription className="flex items-center">
                  <Users className="h-4 w-4 mr-1" />
                  Employés
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {metrics?.employeeCount || 0}
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  {metrics?.employeeGrowth && metrics.employeeGrowth > 0 ? (
                    <>
                      <ArrowUpIcon className="h-4 w-4 text-emerald-500 mr-1" />
                      <span className="text-emerald-500">
                        +{metrics.employeeGrowth}%
                      </span>
                    </>
                  ) : metrics?.employeeGrowth && metrics.employeeGrowth < 0 ? (
                    <>
                      <ArrowDownIcon className="h-4 w-4 text-rose-500 mr-1" />
                      <span className="text-rose-500">
                        {metrics.employeeGrowth}%
                      </span>
                    </>
                  ) : (
                    <span>Stable</span>
                  )}
                  <span className="ml-1">depuis {selectedPeriod}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardDescription className="flex items-center">
                  <FileText className="h-4 w-4 mr-1" />
                  Documents
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {metrics?.documentCount || 0}
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  {metrics?.documentGrowth && metrics.documentGrowth > 0 ? (
                    <>
                      <ArrowUpIcon className="h-4 w-4 text-emerald-500 mr-1" />
                      <span className="text-emerald-500">
                        +{metrics.documentGrowth}%
                      </span>
                    </>
                  ) : metrics?.documentGrowth && metrics.documentGrowth < 0 ? (
                    <>
                      <ArrowDownIcon className="h-4 w-4 text-rose-500 mr-1" />
                      <span className="text-rose-500">
                        {metrics.documentGrowth}%
                      </span>
                    </>
                  ) : (
                    <span>Stable</span>
                  )}
                  <span className="ml-1">depuis {selectedPeriod}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardDescription className="flex items-center">
                  <CheckCircle2 className="h-4 w-4 mr-1" />
                  Taux de validation
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {metrics?.validationRate || 0}%
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  {metrics?.validationRateChange &&
                  metrics.validationRateChange > 0 ? (
                    <>
                      <ArrowUpIcon className="h-4 w-4 text-emerald-500 mr-1" />
                      <span className="text-emerald-500">
                        +{metrics.validationRateChange}%
                      </span>
                    </>
                  ) : metrics?.validationRateChange &&
                    metrics.validationRateChange < 0 ? (
                    <>
                      <ArrowDownIcon className="h-4 w-4 text-rose-500 mr-1" />
                      <span className="text-rose-500">
                        {metrics.validationRateChange}%
                      </span>
                    </>
                  ) : (
                    <span>Stable</span>
                  )}
                  <span className="ml-1">depuis {selectedPeriod}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardDescription className="flex items-center">
                  <Building className="h-4 w-4 mr-1" />
                  Score ESG
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {metrics?.esgScore || 0}/100
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  {metrics?.esgScoreChange && metrics.esgScoreChange > 0 ? (
                    <>
                      <ArrowUpIcon className="h-4 w-4 text-emerald-500 mr-1" />
                      <span className="text-emerald-500">
                        +{metrics.esgScoreChange} pts
                      </span>
                    </>
                  ) : metrics?.esgScoreChange && metrics.esgScoreChange < 0 ? (
                    <>
                      <ArrowDownIcon className="h-4 w-4 text-rose-500 mr-1" />
                      <span className="text-rose-500">
                        {metrics.esgScoreChange} pts
                      </span>
                    </>
                  ) : (
                    <span>Stable</span>
                  )}
                  <span className="ml-1">depuis {selectedPeriod}</span>
                </div>
              </CardContent>
            </Card>
          </>
        )}
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="overview">Vue d'ensemble</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
          <TabsTrigger value="esg">ESG</TabsTrigger>
          <TabsTrigger value="employees">Employés</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Évolution des documents</CardTitle>
                <CardDescription>
                  Nombre de documents téléversés au fil du temps
                </CardDescription>
              </CardHeader>
              <CardContent>
                {isMetricsLoading ? (
                  <div className="w-full h-[300px] flex items-center justify-center">
                    <Skeleton className="h-[250px] w-full" />
                  </div>
                ) : (
                  <div className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={metrics?.documentTrend || []}
                        margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Line
                          type="monotone"
                          dataKey="count"
                          stroke="#8884d8"
                          activeDot={{ r: 8 }}
                          name="Documents"
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Répartition des documents</CardTitle>
                <CardDescription>Distribution par catégorie</CardDescription>
              </CardHeader>
              <CardContent>
                {isMetricsLoading ? (
                  <div className="w-full h-[300px] flex items-center justify-center">
                    <Skeleton className="h-[250px] w-full" />
                  </div>
                ) : (
                  <div className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={metrics?.documentDistribution || []}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                          nameKey="name"
                          label={({ name, percent }) =>
                            `${name}: ${(percent * 100).toFixed(0)}%`
                          }
                        />
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="documents">
          <Card>
            <CardHeader>
              <CardTitle>Activité des documents</CardTitle>
              <CardDescription>
                Téléversements et validations par période
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isMetricsLoading ? (
                <div className="w-full h-[400px] flex items-center justify-center">
                  <Skeleton className="h-[350px] w-full" />
                </div>
              ) : (
                <div className="h-[400px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={metrics?.documentActivity || []}
                      margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar
                        dataKey="uploaded"
                        fill="#8884d8"
                        name="Téléversés"
                      />
                      <Bar dataKey="validated" fill="#82ca9d" name="Validés" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="esg">
          <Card>
            <CardHeader>
              <CardTitle>Scores ESG</CardTitle>
              <CardDescription>
                Répartition des scores par catégorie
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isMetricsLoading ? (
                <div className="w-full h-[400px] flex items-center justify-center">
                  <Skeleton className="h-[350px] w-full" />
                </div>
              ) : (
                <div className="h-[400px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={metrics?.esgScores || []}
                      margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="category" />
                      <YAxis domain={[0, 100]} />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="score" fill="#8884d8" name="Score" />
                      <Bar
                        dataKey="average"
                        fill="#82ca9d"
                        name="Moyenne du secteur"
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="employees">
          <Card>
            <CardHeader>
              <CardTitle>Évolution des employés</CardTitle>
              <CardDescription>
                Nombre d'employés au fil du temps
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isMetricsLoading ? (
                <div className="w-full h-[400px] flex items-center justify-center">
                  <Skeleton className="h-[350px] w-full" />
                </div>
              ) : (
                <div className="h-[400px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                      data={metrics?.employeeTrend || []}
                      margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line
                        type="monotone"
                        dataKey="count"
                        stroke="#8884d8"
                        activeDot={{ r: 8 }}
                        name="Employés"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
