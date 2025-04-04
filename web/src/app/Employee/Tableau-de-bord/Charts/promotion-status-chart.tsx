import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from "recharts";
import { Skeleton } from "@/components/ui/skeleton";
import { CheckCircle2, Clock, XCircle, PlusCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useViewPromotionStatus } from "@/Hooks/Service/Employee/Use-Promotion";
import { useAppSelector } from "@/Redux/Store";

interface PromotionStatusChartProps {
  companyId: string;
  employeeId: string;
}

const STATUS_COLORS = {
  pending: "#FFBB28",
  approved: "#00C49F",
  rejected: "#FF8042",
  none: "#0088FE",
};

const STATUS_ICONS = {
  pending: <Clock className="h-4 w-4" />,
  approved: <CheckCircle2 className="h-4 w-4" />,
  rejected: <XCircle className="h-4 w-4" />,
  none: <PlusCircle className="h-4 w-4" />,
};

export default function PromotionStatusChart({
  companyId,
  employeeId,
}: PromotionStatusChartProps) {
  // Vérifier que les IDs sont définis
  const validCompanyId = companyId || "";
  const validEmployeeId = employeeId || "";

  const { isLoading, isError } = useViewPromotionStatus(
    validCompanyId,
    validEmployeeId
  );
  const promotionRequest = useAppSelector(
    (state) => state.PromotionRequest.promotionRequest
  );

  const currentStatus = promotionRequest?.Status ?? "none";
  const statusLabel = {
    pending: "En attente",
    approved: "Approuvée",
    rejected: "Rejetée",
    none: "Non soumise",
  }[currentStatus];

  const data = [
    {
      name: statusLabel,
      value: 1,
      color: STATUS_COLORS[currentStatus],
    },
  ];

  if (isError) {
    return (
      <Card className="border-destructive/20">
        <CardHeader>
          <CardTitle>Statut de Promotion</CardTitle>
          <CardDescription>
            État actuel de votre demande de promotion
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-64 flex flex-col items-center justify-center gap-4 text-destructive">
            <XCircle className="h-12 w-12" />
            <p className="text-lg font-medium">
              Impossible de charger le statut de promotion
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-4 w-64" />
        </CardHeader>
        <CardContent>
          <div className="h-64 flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            <CardTitle>Statut de Promotion</CardTitle>
            <CardDescription className="mt-1">
              État actuel de votre demande de promotion
            </CardDescription>
          </div>
          <Badge
            variant="outline"
            className={`flex items-center gap-1 text-sm ${
              currentStatus === "approved"
                ? "bg-green-100 text-green-700 border-green-200"
                : currentStatus === "rejected"
                ? "bg-red-100 text-red-700 border-red-200"
                : currentStatus === "pending"
                ? "bg-amber-100 text-amber-700 border-amber-200"
                : "bg-blue-100 text-blue-700 border-blue-200"
            }`}
          >
            {STATUS_ICONS[currentStatus]}
            {statusLabel}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-64 relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={70}
                outerRadius={90}
                paddingAngle={0}
                cornerRadius={8}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={entry.color}
                    stroke="transparent"
                  />
                ))}
              </Pie>
              <Tooltip
                content={({ payload }) => (
                  <div className="bg-white dark:bg-black p-3 rounded-lg border shadow-sm">
                    <p className="font-medium">{payload?.[0]?.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {payload?.[0]?.value === 1 ? "Statut actuel" : ""}
                    </p>
                  </div>
                )}
              />
              <Legend
                content={() => (
                  <div className="flex justify-center gap-4 mt-4">
                    {Object.entries(STATUS_COLORS).map(([key, color]) => (
                      <div
                        key={key}
                        className="flex items-center gap-1 text-xs"
                      >
                        <div
                          className="h-3 w-3 rounded-full"
                          style={{ backgroundColor: color }}
                        />
                        <span>
                          {
                            {
                              pending: "En attente",
                              approved: "Approuvée",
                              rejected: "Rejetée",
                              none: "Non soumise",
                            }[key]
                          }
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <div className="text-center w-full px-4">
              <div className="text-lg font-medium leading-tight">
                {statusLabel}
              </div>
              {promotionRequest?.Status === "rejected" && (
                <p className="text-xs text-muted-foreground mt-1 truncate">
                  {"Raison non spécifiée"}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="mt-6 text-center space-y-2">
          {promotionRequest ? (
            <>
              <p className="text-sm text-muted-foreground">
                Demande soumise le{" "}
                <span className="font-medium">
                  {new Date(promotionRequest.createdAt).toLocaleDateString(
                    "fr-FR",
                    {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    }
                  )}
                </span>
              </p>
              {promotionRequest.updatedAt !== promotionRequest.createdAt && (
                <p className="text-sm text-muted-foreground">
                  Dernière mise à jour le{" "}
                  <span className="font-medium">
                    {new Date(promotionRequest.updatedAt).toLocaleDateString(
                      "fr-FR",
                      {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      }
                    )}
                  </span>
                </p>
              )}
            </>
          ) : (
            <p className="text-sm text-muted-foreground">
              Vous n'avez pas de demande de promotion active
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
