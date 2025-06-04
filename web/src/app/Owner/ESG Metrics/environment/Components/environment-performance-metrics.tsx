import React from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Cell,
  LabelList,
} from "recharts";
import type { Environment } from "@/Types/ESG Metrics/Environment/Environment";

interface ChartData {
  name: string;
  R2: number;
  RMSE: number;
  MAE: number;
}

interface EnvironmentPerformanceMetricsProps {
  environmentData: Environment[];
}

// Design constants
const CHART_MARGIN = { top: 30, right: 40, left: 120, bottom: 30 };
const Y_AXIS_WIDTH = 140;
const MAX_DISPLAY_ITEMS = 15;
const R2_DOMAIN: [number, number] = [0, 1];
const BAR_RADIUS: [number, number, number, number] = [0, 4, 4, 0];
const COLORS = {
  primary: "#10B981",
  hover: "#059669",
  text: "#374151",
  grid: "#E5E7EB",
  background: "#F9FAFB",
};

const EnvironmentPerformanceMetrics: React.FC<
  EnvironmentPerformanceMetricsProps
> = ({ environmentData }) => {
  const prepareChartData = (data: Environment[]): ChartData[] => {
    return data
      .map((env) => ({
        name: env.target_name,
        R2: env.performance_metrics.R2 ?? 0,
        RMSE: env.performance_metrics.RMSE ?? 0,
        MAE: env.performance_metrics.MAE ?? 0,
      }))
      .sort((a, b) => b.R2 - a.R2)
      .slice(0, MAX_DISPLAY_ITEMS);
  };

  const chartData = prepareChartData(environmentData);

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-4 shadow-lg rounded-lg border border-gray-200">
          <p className="font-semibold text-gray-900 mb-2">{label}</p>
          <div className="flex items-center">
            <div className="w-3 h-3 rounded-full bg-emerald-500 mr-2"></div>
            <span className="text-sm text-gray-700">
              R²:{" "}
              <span className="font-medium">{payload[0].value.toFixed(3)}</span>
            </span>
          </div>
        </div>
      );
    }
    return null;
  };

  const renderCustomizedLabel = (props: any) => {
    const { x, y, width, value } = props;
    const radius = 10;

    return (
      <g>
        <text
          x={x + width + 10}
          y={y + 10}
          fill={COLORS.text}
          textAnchor="start"
          dominantBaseline="middle"
          className="text-xs font-medium"
        >
          {value.toFixed(3)}
        </text>
      </g>
    );
  };

  return (
    <div>
      <div className="w-full h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            margin={CHART_MARGIN}
            layout="vertical"
            barSize={24}
          >
            <CartesianGrid
              horizontal={false}
              stroke={COLORS.grid}
              strokeDasharray="3 3"
            />

            <XAxis
              type="number"
              domain={R2_DOMAIN}
              tick={{ fill: COLORS.text }}
              tickLine={{ stroke: COLORS.grid }}
              axisLine={{ stroke: COLORS.grid }}
            />

            <YAxis
              dataKey="name"
              type="category"
              width={Y_AXIS_WIDTH}
              tick={{ fill: COLORS.text }}
              tickLine={false}
              axisLine={{ stroke: COLORS.grid }}
            />

            <Tooltip
              content={<CustomTooltip />}
              cursor={{ fill: COLORS.background, opacity: 0.8 }}
            />

            <Legend
              verticalAlign="top"
              align="right"
              iconSize={12}
              iconType="circle"
              wrapperStyle={{ paddingBottom: 20 }}
              formatter={(value) => (
                <span className="text-sm text-gray-600">{value}</span>
              )}
            />

            <Bar
              dataKey="R2"
              name="R² Score"
              fill={COLORS.primary}
              radius={BAR_RADIUS}
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS.primary} />
              ))}
              <LabelList
                dataKey="R2"
                content={renderCustomizedLabel}
                position="right"
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-2 text-xs text-gray-500 text-right">
        Showing top {Math.min(MAX_DISPLAY_ITEMS, environmentData.length)} of{" "}
        {environmentData.length} items
      </div>
    </div>
  );
};

export default EnvironmentPerformanceMetrics;
