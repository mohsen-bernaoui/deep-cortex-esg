import type React from "react";
import type { Social } from "@/Types/ESG Metrics/Social/Social";
import {
  CartesianGrid,
  ResponsiveContainer,
  XAxis,
  YAxis,
  ReferenceLine,
  Area,
  AreaChart,
} from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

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
      type: "historical",
    })
  );

  const testData = socialData.test_data.actual.dates.map((date, index) => ({
    date,
    actual: socialData.test_data.actual.values[index],
    predicted: socialData.test_data.predicted.values[index],
    type: "test",
  }));

  const forecastData = socialData.forecasts.dates.map((date, index) => ({
    date,
    actual: null,
    predicted: socialData.forecasts.values[index],
    type: "forecast",
  }));

  const combinedData = [...historicalData, ...testData, ...forecastData];
  const forecastStartDate = testData[0]?.date;

  const chartConfig = {
    actual: {
      label: "Valeurs réelles",
      color: "hsl(var(--chart-1))",
    },
    predicted: {
      label: "Prévisions",
      color: "hsl(var(--chart-2))",
    },
  };

  return (
    <div className="w-full h-full">
      <ChartContainer config={chartConfig} className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={combinedData}
            margin={{ top: 10, right: 10, left: 10, bottom: 10 }}
          >
            <defs>
              <linearGradient
                id="socialActualGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="5%"
                  stopColor="hsl(var(--chart-1))"
                  stopOpacity={0.3}
                />
                <stop
                  offset="95%"
                  stopColor="hsl(var(--chart-1))"
                  stopOpacity={0.05}
                />
              </linearGradient>
              <linearGradient
                id="socialForecastGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="5%"
                  stopColor="hsl(var(--chart-2))"
                  stopOpacity={0.2}
                />
                <stop
                  offset="95%"
                  stopColor="hsl(var(--chart-2))"
                  stopOpacity={0.05}
                />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="2 2"
              stroke="hsl(var(--muted-foreground))"
              opacity={0.15}
            />
            <XAxis
              dataKey="date"
              axisLine={false}
              tickLine={false}
              tick={{
                fontSize: 10,
                fill: "hsl(var(--muted-foreground))",
              }}
              tickFormatter={(value) => {
                const date = new Date(value);
                return date.toLocaleDateString("fr-FR", {
                  month: "short",
                  year: "2-digit",
                });
              }}
              height={30}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{
                fontSize: 10,
                fill: "hsl(var(--muted-foreground))",
              }}
              width={40}
            />
            <ChartTooltip
              content={
                <ChartTooltipContent
                  formatter={(value, name) => [
                    value !== null ? Number(value).toFixed(2) : "N/A",
                    chartConfig[name as keyof typeof chartConfig]?.label ||
                      name,
                  ]}
                  labelFormatter={(value) => {
                    const date = new Date(value);
                    return date.toLocaleDateString("fr-FR", {
                      year: "numeric",
                      month: "long",
                    });
                  }}
                  className="bg-background/95 backdrop-blur-sm border shadow-md rounded-md p-2"
                />
              }
            />
            {forecastStartDate && (
              <ReferenceLine
                x={forecastStartDate}
                stroke="hsl(var(--muted-foreground))"
                strokeDasharray="3 3"
                opacity={0.5}
              />
            )}
            <Area
              type="monotone"
              dataKey="actual"
              stroke="var(--color-actual)"
              fill="url(#socialActualGradient)"
              dot={{ r: 2, fill: "var(--color-actual)" }}
              activeDot={{
                r: 4,
                stroke: "var(--color-actual)",
                strokeWidth: 2,
              }}
              strokeWidth={2}
              connectNulls={false}
            />
            <Area
              type="monotone"
              dataKey="predicted"
              stroke="var(--color-predicted)"
              fill="url(#socialForecastGradient)"
              dot={{ r: 2, fill: "var(--color-predicted)" }}
              activeDot={{
                r: 4,
                stroke: "var(--color-predicted)",
                strokeWidth: 2,
              }}
              strokeWidth={2}
              strokeDasharray="4 2"
              connectNulls={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </ChartContainer>
    </div>
  );
};

export default SocialForecastChart;
