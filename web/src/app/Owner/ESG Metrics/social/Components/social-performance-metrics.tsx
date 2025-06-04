import type React from "react";
import type { Social } from "@/Types/ESG Metrics/Social/Social";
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

interface SocialPerformanceMetricsProps {
  socialData: Social[];
}

const SocialPerformanceMetrics: React.FC<SocialPerformanceMetricsProps> = ({
  socialData,
}) => {
  // Prepare data for the chart
  const data = socialData.map((soc) => ({
    name: soc.target_name,
    R2: soc.performance_metrics.R2 || 0,
    RMSE: soc.performance_metrics.RMSE || 0,
    MAE: soc.performance_metrics.MAE || 0,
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
        <Bar dataKey="R2" name="R²" fill="#3B82F6" />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default SocialPerformanceMetrics;
