import { KPICard } from "../../KPICard";
import {
  Users,
  UserCheck,
  Briefcase,
  GraduationCap,
  HeartHandshake,
} from "lucide-react";

const mockData = {
  genderPayGap: [
    { category: "Cadres", male: 100, female: 85 },
    { category: "Employés", male: 100, female: 92 },
    { category: "Ouvriers", male: 100, female: 95 },
  ],
  employment: [
    { year: 2018, cdi: 800, cdd: 150, freelance: 50 },
    { year: 2019, cdi: 850, cdd: 140, freelance: 60 },
    { year: 2020, cdi: 900, cdd: 130, freelance: 70 },
    { year: 2021, cdi: 950, cdd: 120, freelance: 80 },
    { year: 2022, cdi: 1000, cdd: 110, freelance: 90 },
  ],
  diversity: [
    { axis: "Genre", value: 0.8 },
    { axis: "Âge", value: 0.6 },
    { axis: "Origine", value: 0.7 },
    { axis: "Handicap", value: 0.5 },
    { axis: "Formation", value: 0.9 },
  ],
  workAccidents: [
    { year: 2018, value: 10 },
    { year: 2019, value: 8 },
    { year: 2020, value: 7 },
    { year: 2021, value: 5 },
    { year: 2022, value: 4 },
  ],
  training: [
    { year: 2018, value: 20 },
    { year: 2019, value: 22 },
    { year: 2020, value: 25 },
    { year: 2021, value: 28 },
    { year: 2022, value: 30 },
  ],
  communityInvestment: [
    { year: 2018, value: 500000 },
    { year: 2019, value: 550000 },
    { year: 2020, value: 600000 },
    { year: 2021, value: 650000 },
    { year: 2022, value: 700000 },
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
      {[
        {
          title: "Écart Salarial H/F",
          value: `${100 - mockData.genderPayGap[0].female}%`,
          change: -2.2,
          trend: "down",
          icon: <Users className="h-4 w-4" />,
        },
        {
          title: "Nombre d'Employés",
          value:
            getLatestData(mockData.employment, selectedYear).cdi +
            getLatestData(mockData.employment, selectedYear).cdd +
            getLatestData(mockData.employment, selectedYear).freelance,
          change: 7.1,
          trend: "up",
          icon: <Briefcase className="h-4 w-4" />,
        },
        {
          title: "Diversité",
          value: `${(
            (mockData.diversity.reduce((acc, curr) => acc + curr.value, 0) /
              mockData.diversity.length) *
            100
          ).toFixed(0)}%`,
          description: "Score global",
          icon: <UserCheck className="h-4 w-4" />,
        },
        {
          title: "Accidents du Travail",
          value: getLatestData(mockData.workAccidents, selectedYear).value,
          change: -20,
          trend: "down",
          icon: <Briefcase className="h-4 w-4" />,
        },
        {
          title: "Heures de Formation",
          value: `${getLatestData(mockData.training, selectedYear).value}h`,
          change: 7.1,
          trend: "up",
          icon: <GraduationCap className="h-4 w-4" />,
        },
        {
          title: "Investissement Communautaire",
          value: `${(
            getLatestData(mockData.communityInvestment, selectedYear).value /
            1000000
          ).toFixed(2)}M€`,
          change: 7.7,
          trend: "up",
          icon: <HeartHandshake className="h-4 w-4" />,
        },
      ].map((kpi, index) => (
        <KPICard
          key={index}
          title={kpi.title}
          value={kpi.value}
          change={kpi.change}
          trend={kpi.trend}
          icon={kpi.icon}
          color={color}
        />
      ))}
    </div>
  );
}
