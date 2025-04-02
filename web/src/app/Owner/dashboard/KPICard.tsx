import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ArrowDownIcon, ArrowUpIcon } from "lucide-react";

interface KPICardProps {
  title: string;
  value: string | number;
  description?: string;
  change?: number;
  trend?: "up" | "down" | "neutral";
  icon?: React.ReactNode;
  color: string;
}

export function KPICard({
  title,
  value,
  description,
  change,
  trend,
  icon,
  color,
}: KPICardProps) {
  return (
    <Card className="overflow-hidden bg-white dark:bg-gray-800">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400 flex items-center">
          {icon && (
            <span className="mr-2" style={{ color }}>
              {icon}
            </span>
          )}
          {title}
        </CardTitle>
        {trend && (
          <div
            className={`text-xs font-medium ${
              trend === "up"
                ? "text-green-600 dark:text-green-400"
                : trend === "down"
                ? "text-red-600 dark:text-red-400"
                : "text-gray-600 dark:text-gray-400"
            }`}
          >
            {trend === "up" ? (
              <ArrowUpIcon className="h-4 w-4 inline mr-1" />
            ) : trend === "down" ? (
              <ArrowDownIcon className="h-4 w-4 inline mr-1" />
            ) : null}
            {change && `${change > 0 ? "+" : ""}${change}%`}
          </div>
        )}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold" style={{ color }}>
          {value}
        </div>
        {description && (
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            {description}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
