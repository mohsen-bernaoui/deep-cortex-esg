import React from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Cell,
  Tooltip,
  LabelList,
  Legend,
} from "recharts";
import type { Governance } from "@/Types/ESG Metrics/Governance/Governance";

interface ChartData {
  name: string;
  fullName: string;
  R2: number;
  RMSE: number;
  MAE: number;
}

interface GovernancePerformanceMetricsProps {
  governanceData: Governance[];
}

// Design constants
const CHART_MARGIN = { top: 20, right: 40, left: 100, bottom: 20 };
const Y_AXIS_WIDTH = 80;
const MAX_DISPLAY_ITEMS = 8;
const R2_DOMAIN: [number, number] = [0, 1];
const BAR_RADIUS: [number, number, number, number] = [0, 4, 4, 0];

const COLORS = [
  "#3B82F6", // Excellent (blue)
  "#10B981", // Good (emerald)
  "#F59E0B", // Average (amber)
  "#EF4444", // Poor (red)
  "#8B5CF6", // Very Poor (purple)
];

const GovernancePerformanceMetrics: React.FC<
  GovernancePerformanceMetricsProps
> = ({ governanceData }) => {
  // Prepare and sort data
  const prepareChartData = (data: Governance[]): ChartData[] => {
    if (!data || data.length === 0) return [];

    return data
      .map((gov) => ({
        name:
          gov.target_name.length > 20
            ? `${gov.target_name.substring(0, 20)}...`
            : gov.target_name,
        fullName: gov.target_name,
        R2: gov.performance_metrics?.R2 ?? 0,
        RMSE: gov.performance_metrics?.RMSE ?? 0,
        MAE: gov.performance_metrics?.MAE ?? 0,
      }))
      .sort((a, b) => b.R2 - a.R2)
      .slice(0, MAX_DISPLAY_ITEMS);
  };

  const chartData = prepareChartData(governanceData);

  const getPerformanceColor = (r2: number): string => {
    if (r2 >= 0.8) return COLORS[0];
    if (r2 >= 0.6) return COLORS[1];
    if (r2 >= 0.4) return COLORS[2];
    if (r2 >= 0.2) return COLORS[3];
    return COLORS[4];
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload || payload.length === 0) return null;

    const data = payload[0].payload;
    return (
      <div className="bg-white p-3 border rounded shadow-lg text-sm">
        <p className="font-bold">{data.fullName}</p>
        <p>R²: {data.R2.toFixed(3)}</p>
        <p>RMSE: {data.RMSE.toFixed(2)}</p>
        <p>MAE: {data.MAE.toFixed(2)}</p>
      </div>
    );
  };

  const renderBarLabel = ({ x, y, width, value }: any) => {
    return (
      <text
        x={x + width + 10}
        y={y + 10}
        fill="#333"
        textAnchor="start"
        fontSize={10}
        fontWeight={500}
      >
        {value.toFixed(3)}
      </text>
    );
  };

  if (!governanceData || governanceData.length === 0) {
    return (
      <div className="w-full h-[300px] flex items-center justify-center text-gray-500">
        No governance data available
      </div>
    );
  }

  if (chartData.length === 0) {
    return (
      <div className="w-full h-[300px] flex items-center justify-center text-gray-500">
        No valid data to display
      </div>
    );
  }

  return (
    <div className="w-full h-[300px]">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={chartData}
          layout="vertical" // Changed to vertical to match working version
          margin={CHART_MARGIN}
          barSize={24}
        >
          <CartesianGrid
            strokeDasharray="2 2"
            stroke="#e5e7eb"
            opacity={0.5}
            horizontal={true}
            vertical={false}
          />

          <XAxis
            type="number"
            domain={R2_DOMAIN}
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 10, fill: "#6b7280" }}
            tickFormatter={(value) => value.toFixed(1)}
          />

          <YAxis
            dataKey="name"
            type="category"
            width={Y_AXIS_WIDTH}
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 10, fill: "#6b7280" }}
          />

          <Tooltip content={<CustomTooltip />} />
          <Legend />

          <Bar dataKey="R2" name="R² Score" radius={BAR_RADIUS}>
            {chartData.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={getPerformanceColor(entry.R2)}
                stroke={getPerformanceColor(entry.R2)}
                strokeWidth={1}
              />
            ))}
            <LabelList dataKey="R2" content={renderBarLabel} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default GovernancePerformanceMetrics;
