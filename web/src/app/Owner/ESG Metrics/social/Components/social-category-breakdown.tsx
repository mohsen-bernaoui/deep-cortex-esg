import type React from "react";
import type { Social } from "@/Types/ESG Metrics/Social/Social";
import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

interface SocialCategoryBreakdownProps {
  socialData: Social[];
}

const SocialCategoryBreakdown: React.FC<SocialCategoryBreakdownProps> = ({
  socialData,
}) => {
  // Count metrics by category
  const categoryCounts: Record<string, number> = {};

  socialData.forEach((soc) => {
    const category = soc.socialSpecificData?.category || "Non catégorisé";
    if (!categoryCounts[category]) {
      categoryCounts[category] = 0;
    }
    categoryCounts[category] += 1;
  });

  const data = Object.entries(categoryCounts).map(([category, count]) => ({
    name: category,
    value: count,
    color: getCategoryColor(category),
  }));

  function getCategoryColor(category: string): string {
    const colors: Record<string, string> = {
      Diversité: "#3B82F6",
      "Santé et Sécurité": "#60A5FA",
      Formation: "#93C5FD",
      "Droits Humains": "#2563EB",
      "Non catégorisé": "#9CA3AF",
    };

    return colors[category] || "#3B82F6";
  }

  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          labelLine={false}
          outerRadius={80}
          fill="#8884d8"
          dataKey="value"
          label={({ name, percent }) =>
            `${name} ${(percent * 100).toFixed(0)}%`
          }
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip
          formatter={(value) => [`${value} métriques`, ""]}
          labelStyle={{ fontWeight: "bold" }}
        />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
};

export default SocialCategoryBreakdown;
