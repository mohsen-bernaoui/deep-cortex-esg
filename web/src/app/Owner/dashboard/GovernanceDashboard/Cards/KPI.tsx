import { KPICard } from "../../KPICard";
import {
    Users,
    UserCheck,
    DollarSign,
    ShieldCheck,
    AlertTriangle,
    Lock,
  } from "lucide-react";
const mockData = {
  boardDiversity: [
    { name: "Hommes", value: 60 },
    { name: "Femmes", value: 40 },
  ],
  boardIndependence: [
    { name: "Indépendants", value: 70 },
    { name: "Non-indépendants", value: 30 },
  ],
  executiveCompensation: [
    { name: "Salaire de base", value: 1000000 },
    { name: "Bonus", value: 500000 },
    { name: "Actions", value: 1500000 },
    { name: "Autres avantages", value: 200000 },
  ],
  supplierAssessment: [
    { category: "Environnement", score: 80 },
    { category: "Droits du travail", score: 75 },
    { category: "Droits de l'Homme", score: 85 },
    { category: "Anti-corruption", score: 90 },
    { category: "Santé et sécurité", score: 85 },
  ],
  ethicsViolations: [
    { year: 2018, value: 5 },
    { year: 2019, value: 4 },
    { year: 2020, value: 3 },
    { year: 2021, value: 2 },
    { year: 2022, value: 1 },
  ],
  dataBreaches: [
    { year: 2018, value: 2 },
    { year: 2019, value: 1 },
    { year: 2020, value: 1 },
    { year: 2021, value: 0 },
    { year: 2022, value: 0 },
  ],
  responsibleProcurement: [
    { name: "Fournisseurs durables", size: 60 },
    { name: "Fournisseurs en transition", size: 30 },
    { name: "Fournisseurs non-conformes", size: 10 },
  ],
};
interface KPIProps {
  selectedYear: string;
  color: string;
}
export default function Kpi({ selectedYear, color }: KPIProps) {
  const getLatestData = (dataSet: any[], year: string) => {
    return (
      dataSet.find((item) => item.year.toString() === year) ||
      dataSet[dataSet.length - 1]
    );
  };
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      <KPICard
        title="Diversité du Conseil"
        value={`${
          mockData.boardDiversity.find((item) => item.name === "Femmes")?.value
        }%`}
        description="Femmes au conseil"
        icon={<Users className="h-4 w-4" />}
        color={color}
      />
      <KPICard
        title="Indépendance du Conseil"
        value={`${
          mockData.boardIndependence.find(
            (item) => item.name === "Indépendants"
          )?.value
        }%`}
        description="Membres indépendants"
        icon={<UserCheck className="h-4 w-4" />}
        color={color}
      />
      <KPICard
        title="Rémunération des Dirigeants"
        value={`${(
          mockData.executiveCompensation.reduce(
            (acc, curr) => acc + curr.value,
            0
          ) / 1000000
        ).toFixed(2)}M€`}
        description="Total"
        icon={<DollarSign className="h-4 w-4" />}
        color={color}
      />
      <KPICard
        title="Évaluation des Fournisseurs"
        value={`${(
          mockData.supplierAssessment.reduce(
            (acc, curr) => acc + curr.score,
            0
          ) / mockData.supplierAssessment.length
        ).toFixed(0)}%`}
        description="Score moyen"
        icon={<ShieldCheck className="h-4 w-4" />}
        color={color}
      />
      <KPICard
        title="Violations Éthiques"
        value={getLatestData(mockData.ethicsViolations, selectedYear).value}
        change={-50}
        trend="down"
        icon={<AlertTriangle className="h-4 w-4" />}
        color={color}
      />
      <KPICard
        title="Violations de Données"
        value={getLatestData(mockData.dataBreaches, selectedYear).value}
        change={-100}
        trend="down"
        icon={<Lock className="h-4 w-4" />}
        color={color}
      />
    </div>
  );
}
