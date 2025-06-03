import type React from "react";
import type { Environment } from "@/Types/ESG Metrics/Environment/Environment";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

interface EnvironmentPerformanceMetricsProps {
  environmentData: Environment[];
}

const EnvironmentPerformanceMetrics: React.FC<
  EnvironmentPerformanceMetricsProps
> = ({ environmentData }) => {
  // Prepare data for the chart
  const data = environmentData.map((env) => ({
    name: env.target_name,
    R2: env.performance_metrics.R2 ?? 0,
    RMSE: env.performance_metrics.RMSE ?? 0,
    MAE: env.performance_metrics.MAE ?? 0,
  }));

  // Sort by R2 for better visualization
  data.sort((a, b) => b.R2 - a.R2);

  // Limit to top 10 for readability
  const topData = data.slice(0, 10);

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart
        data={topData}
        margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
        layout="vertical"
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis type="number" domain={[0, 1]} />
        <YAxis dataKey="name" type="category" width={150} />
        <Tooltip
          formatter={(value) => [value.toFixed(3), ""]}
          labelStyle={{ fontWeight: "bold" }}
        />
        <Legend />
        <Bar dataKey="R2" name="R²" fill="#10B981" />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default EnvironmentPerformanceMetrics;
