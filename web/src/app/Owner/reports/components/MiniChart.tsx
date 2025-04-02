import { Line, LineChart, ResponsiveContainer } from "recharts";

interface MiniChartProps {
  data: { value: number }[];
  color: string;
}

export function MiniChart({ data, color }: MiniChartProps) {
  return (
    <ResponsiveContainer width={60} height={30}>
      <LineChart data={data}>
        <Line
          type="monotone"
          dataKey="value"
          stroke={color}
          strokeWidth={2}
          dot={false}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
