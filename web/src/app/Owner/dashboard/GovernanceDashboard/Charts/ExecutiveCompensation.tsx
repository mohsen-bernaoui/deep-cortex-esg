import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
} from "recharts";

//
//
//

const data = [
  {
    position: "CEO",
    base: 1500000,
    bonus: 1000000,
    stock: 10000000,
    other: 300000,
  },
  {
    position: "CFO",
    base: 1000000,
    bonus: 600000,
    stock: 5000000,
    other: 250000,
  },
  {
    position: "COO",
    base: 900000,
    bonus: 500000,
    stock: 4000000,
    other: 150000,
  },
  {
    position: "CTO",
    base: 850000,
    bonus: 450000,
    stock: 3500000,
    other: 130000,
  },
  {
    position: "VP of Marketing",
    base: 550000,
    bonus: 250000,
    stock: 1000000,
    other: 80000,
  },
  {
    position: "VP of Sales",
    base: 500000,
    bonus: 300000,
    stock: 800000,
    other: 70000,
  },
];

interface ExecutiveCompensationProps {
  year: string;
}

export function ExecutiveCompensation({ year }: ExecutiveCompensationProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Executive Compensation</CardTitle>
        <CardDescription>
          Breakdown of compensation for top executives
        </CardDescription>
      </CardHeader>
      <CardContent className="h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical">
            <XAxis type="number" />
            <YAxis dataKey="position" type="category" />
            <Tooltip
              formatter={(value) => new Intl.NumberFormat().format(value)}
            />
            <Legend />
            <CartesianGrid strokeDasharray="3 3" />
            <Bar dataKey="base" stackId="a" fill="#8884d8" name="Base Salary" />
            <Bar dataKey="bonus" stackId="a" fill="#82ca9d" name="Bonus" />
            <Bar
              dataKey="stock"
              stackId="a"
              fill="#ffc658"
              name="Stock Awards"
            />
            <Bar
              dataKey="other"
              stackId="a"
              fill="#ff7300"
              name="Other Compensation"
            />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
