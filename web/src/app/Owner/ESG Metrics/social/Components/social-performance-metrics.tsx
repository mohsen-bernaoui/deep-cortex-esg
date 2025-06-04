import React from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Cell,
  LabelList,
  Tooltip,
} from "recharts";
import type { Social } from "@/Types/ESG Metrics/Social/Social";

interface ChartData {
  name: string;
  fullName: string;
  R2: number;
  RMSE: number;
  MAE: number;
}

interface SocialPerformanceMetricsProps {
  socialData: Social[];
}

const CHART_MARGIN = { top: 30, right: 40, left: 120, bottom: 30 };
const Y_AXIS_WIDTH = 140;
const MAX_DISPLAY_ITEMS = 15;
const R2_DOMAIN: [number, number] = [0, 1];
const BAR_RADIUS: [number, number, number, number] = [0, 4, 4, 0];

const COLORS = [
  "#3B82F6", // Excellent (blue)
  "#10B981", // Good (emerald)
  "#F59E0B", // Average (amber)
  "#EF4444", // Poor (red)
  "#8B5CF6", // Very Poor (purple)
];

const SocialPerformanceMetrics: React.FC<SocialPerformanceMetricsProps> = ({
  socialData,
}) => {
  const prepareChartData = (data: Social[]): ChartData[] => {
    if (!data) return [];

    return data
      .map((soc) => ({
        name:
          soc.target_name.length > 20
            ? `${soc.target_name.substring(0, 20)}...`
            : soc.target_name,
        fullName: soc.target_name,
        R2: soc.performance_metrics?.R2 ?? 0,
        RMSE: soc.performance_metrics?.RMSE ?? 0,
        MAE: soc.performance_metrics?.MAE ?? 0,
      }))
      .sort((a, b) => b.R2 - a.R2)
      .slice(0, MAX_DISPLAY_ITEMS);
  };

  const chartData = prepareChartData(socialData);

  const getPerformanceColor = (r2: number): string => {
    if (r2 >= 0.8) return COLORS[0];
    if (r2 >= 0.6) return COLORS[1];
    if (r2 >= 0.4) return COLORS[2];
    if (r2 >= 0.2) return COLORS[3];
    return COLORS[4];
  };

  const CustomTooltip = ({ active, payload }: any) => {
    if (!active || !payload || !payload.length) return null;

    const data = payload[0].payload;
    return (
      <div className="bg-white p-3 border rounded shadow-lg">
        <p className="font-bold">{data.fullName}</p>
        <p>R²: {data.R2.toFixed(3)}</p>
        <p>RMSE: {data.RMSE.toFixed(2)}</p>
        <p>MAE: {data.MAE.toFixed(2)}</p>
      </div>
    );
  };

  const renderBarLabel = (props: any) => {
    const { x, y, width, value } = props;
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

  if (!socialData || socialData.length === 0) {
    return (
      <div className="text-center p-8 text-gray-500">No data available</div>
    );
  }

  return (
    <div className="w-full h-[300px]">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={chartData}
          margin={CHART_MARGIN}
          layout="vertical"
          barSize={24}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="#eee"
            horizontal={false}
          />
          <XAxis
            type="number"
            domain={R2_DOMAIN}
            tick={{ fill: "#666", fontSize: 10 }}
            tickLine={{ stroke: "#ddd" }}
          />
          <YAxis
            dataKey="name"
            type="category"
            width={Y_AXIS_WIDTH}
            tick={{ fill: "#666", fontSize: 11 }}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} />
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
      <div className="mt-2 text-xs text-gray-500 text-right">
        Showing top {Math.min(MAX_DISPLAY_ITEMS, socialData.length)} of{" "}
        {socialData.length} items
      </div>
    </div>
  );
};

export default SocialPerformanceMetrics;
