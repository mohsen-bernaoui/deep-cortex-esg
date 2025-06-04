import type React from "react";
import type { Social } from "@/Types/ESG Metrics/Social/Social";
import {
  Line,
  LineChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

interface SocialForecastChartProps {
  socialData: Social;
}

const SocialForecastChart: React.FC<SocialForecastChartProps> = ({
  socialData,
}) => {
  // Combine historical and forecast data
  const historicalData = socialData.training_data.target.dates.map(
    (date, index) => ({
      date,
      actual: socialData.training_data.target.values[index],
      predicted: null,
    })
  );

  const testData = socialData.test_data.actual.dates.map((date, index) => ({
    date,
    actual: socialData.test_data.actual.values[index],
    predicted: socialData.test_data.predicted.values[index],
  }));

  const forecastData = socialData.forecasts.dates.map((date, index) => ({
    date,
    actual: null,
    predicted: socialData.forecasts.values[index],
  }));

  const combinedData = [...historicalData, ...testData, ...forecastData];

  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart
        data={combinedData}
        margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis
          dataKey="date"
          tickFormatter={(value) => {
            const date = new Date(value);
            return date.toLocaleDateString("fr-FR", {
              year: "2-digit",
              month: "numeric",
            });
          }}
        />
        <YAxis />
        <Tooltip
          labelFormatter={(value) => {
            const date = new Date(value);
            return date.toLocaleDateString("fr-FR", {
              year: "numeric",
              month: "long",
              day: "numeric",
            });
          }}
          formatter={(value) => [value !== null ? value.toFixed(2) : "N/A", ""]}
        />
        <Legend />
        <Line
          type="monotone"
          dataKey="actual"
          name="Valeurs réelles"
          stroke="#3B82F6"
          dot={{ r: 1 }}
          activeDot={{ r: 5 }}
          strokeWidth={2}
          connectNulls
        />
        <Line
          type="monotone"
          dataKey="predicted"
          name="Prévisions"
          stroke="#F59E0B"
          dot={{ r: 1 }}
          activeDot={{ r: 5 }}
          strokeWidth={2}
          strokeDasharray="5 5"
          connectNulls
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default SocialForecastChart;
