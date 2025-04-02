import {
  Bar,
  BarChart,
  Line,
  LineChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  Cell,
} from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const generateMockData = (kpi: any) => {
  const months = [
    "Jan",
    "Fév",
    "Mar",
    "Avr",
    "Mai",
    "Juin",
    "Juil",
    "Aoû",
    "Sep",
    "Oct",
    "Nov",
    "Déc",
  ];
  return months.map((month, index) => ({
    name: month,
    [kpi.name]: Math.floor(
      Math.random() * (kpi.target - kpi.benchmark) + kpi.benchmark
    ),
  }));
};

const formatValue = (value: number, unit: string) => {
  return `${value.toLocaleString("fr-FR")}${unit}`;
};

export function DashboardCharts({ kpi }: { kpi: any }) {
  const lineData = generateMockData(kpi);

  const barData = [
    { name: "Valeur Actuelle", value: kpi.value },
    { name: "Cible", value: kpi.target },
    { name: "Référence", value: kpi.benchmark },
  ];

  const colors = {
    primary: "#3B82F6",
    secondary: "#10B981",
    tertiary: "#F59E0B",
    background: "#F3F4F6",
    text: "#1F2937",
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Évolution sur 12 mois</CardTitle>
          <CardDescription>
            Tendance de {kpi.name.toLowerCase()} sur l'année écoulée
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart
              data={lineData}
              margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke={colors.background} />
              <XAxis dataKey="name" stroke={colors.text} />
              <YAxis stroke={colors.text} />
              <Tooltip
                contentStyle={{
                  backgroundColor: colors.background,
                  border: "none",
                }}
                formatter={(value) => formatValue(value as number, kpi.unit)}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey={kpi.name}
                stroke={colors.primary}
                strokeWidth={2}
                dot={{ fill: colors.primary, strokeWidth: 2 }}
                activeDot={{ r: 8 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Comparaison des valeurs clés</CardTitle>
          <CardDescription>
            Valeur actuelle vs Cible et Référence
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart
              data={barData}
              margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
              barGap={10} // Espacement entre les barres
              barCategoryGap={90} // Espacement entre groupes de barres
            >
              {/* Grille discrète pour lisibilité */}
              <CartesianGrid
                strokeDasharray="3 3"
                stroke={colors.muted}
                vertical={false}
              />

              {/* Axe X : Meilleure lisibilité */}
              <XAxis
                dataKey="name"
                stroke={colors.text}
                tick={{ fontSize: 14, fontWeight: 500 }}
              />

              {/* Axe Y : Formatage optimisé */}
              <YAxis
                stroke={colors.text}
                tickFormatter={(value) =>
                  formatValue(value as number, kpi.unit)
                }
              />

              {/* Infobulle avec design épuré */}
              <Tooltip
                cursor={{ fill: "rgba(0, 0, 0, 0.05)" }} // Effet survol
                contentStyle={{
                  backgroundColor: colors.background,
                  borderRadius: "8px",
                  boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.1)",
                  border: "none",
                }}
                formatter={(value) => formatValue(value as number, kpi.unit)}
              />

              {/* Légende stylisée */}
              <Legend
                verticalAlign="top"
                align="center"
                wrapperStyle={{
                  fontSize: 14,
                  fontWeight: "bold",
                  marginBottom: 10,
                }}
              />

              {/* Barres améliorées */}
              <Bar
                dataKey="value"
                radius={[6, 6, 0, 0]}
                animationDuration={800}
              >
                {barData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={
                      index === 0
                        ? colors.primary // Valeur actuelle
                        : index === 1
                        ? colors.secondary // Cible
                        : colors.tertiary // Benchmark
                    }
                    style={{ transition: "fill 0.3s ease-in-out" }} // Animation fluide
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Résumé du KPI</CardTitle>
          <CardDescription>
            Informations clés pour {kpi.name.toLowerCase()}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              {
                title: "Valeur Actuelle",
                value: kpi.value,
                color: colors.primary,
              },
              { title: "Cible", value: kpi.target, color: colors.secondary },
              {
                title: "Référence",
                value: kpi.benchmark,
                color: colors.tertiary,
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white overflow-hidden rounded-lg shadow"
              >
                <div className="px-4 py-5 sm:p-6">
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    {item.title}
                  </dt>
                  <dd
                    className="mt-1 text-3xl font-semibold"
                    style={{ color: item.color }}
                  >
                    {formatValue(item.value, kpi.unit)}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </CardContent>
      </Card>
    </div>
  );
}
