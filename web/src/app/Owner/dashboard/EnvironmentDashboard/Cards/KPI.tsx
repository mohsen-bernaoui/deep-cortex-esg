import { KPICard } from "../../KPICard";
import { Leaf, Droplet, Factory, Recycle } from "lucide-react";
const mockData = {
  energyConsumption: [
    { year: 2018, renewable: 30, nonRenewable: 70 },
    { year: 2019, renewable: 35, nonRenewable: 65 },
    { year: 2020, renewable: 40, nonRenewable: 60 },
    { year: 2021, renewable: 45, nonRenewable: 55 },
    { year: 2022, renewable: 50, nonRenewable: 50 },
  ],
  energyIntensity: [
    { year: 2018, value: 0.5 },
    { year: 2019, value: 0.48 },
    { year: 2020, value: 0.45 },
    { year: 2021, value: 0.42 },
    { year: 2022, value: 0.4 },
  ],
  energyMix: [
    { name: "Solaire", value: 30 },
    { name: "Éolien", value: 20 },
    { name: "Hydraulique", value: 15 },
    { name: "Gaz", value: 25 },
    { name: "Charbon", value: 10 },
  ],
  waterConsumption: [
    { year: 2018, consumption: 1000, recycled: 200 },
    { year: 2019, consumption: 950, recycled: 220 },
    { year: 2020, consumption: 920, recycled: 250 },
    { year: 2021, consumption: 900, recycled: 270 },
    { year: 2022, consumption: 880, recycled: 300 },
  ],
  ghgEmissions: [
    { year: 2018, scope1: 500, scope2: 300, scope3: 200 },
    { year: 2019, scope1: 480, scope2: 290, scope3: 180 },
    { year: 2020, scope1: 450, scope2: 270, scope3: 160 },
    { year: 2021, scope1: 420, scope2: 250, scope3: 150 },
    { year: 2022, scope1: 400, scope2: 230, scope3: 120 },
  ],
  ghgIntensity: [
    { year: 2018, value: 0.25 },
    { year: 2019, value: 0.24 },
    { year: 2020, value: 0.22 },
    { year: 2021, value: 0.21 },
    { year: 2022, value: 0.19 },
  ],
  waste: [
    { year: 2018, industrial: 300, recyclable: 150, hazardous: 50 },
    { year: 2019, industrial: 290, recyclable: 160, hazardous: 45 },
    { year: 2020, industrial: 280, recyclable: 170, hazardous: 40 },
    { year: 2021, industrial: 270, recyclable: 180, hazardous: 35 },
    { year: 2022, industrial: 260, recyclable: 190, hazardous: 30 },
  ],
  materials: [
    { name: "Recyclé", value: 40 },
    { name: "Renouvelable", value: 30 },
    { name: "Non-renouvelable", value: 30 },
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
        title="Consommation d'Énergie"
        value={`${
          getLatestData(mockData.energyConsumption, selectedYear).renewable +
          getLatestData(mockData.energyConsumption, selectedYear).nonRenewable
        } MWh`}
        change={-6.5}
        trend="down"
        icon={<Leaf className="h-4 w-4" />}
        color={color}
      />
      <KPICard
        title="Intensité Énergétique"
        value={`${
          getLatestData(mockData.energyIntensity, selectedYear).value
        } MWh/M€`}
        change={-4.8}
        trend="down"
        icon={<Factory className="h-4 w-4" />}
        color={color}
      />
      <KPICard
        title="Consommation d'Eau"
        value={`${
          getLatestData(mockData.waterConsumption, selectedYear).consumption
        } m³`}
        change={-2.2}
        trend="down"
        icon={<Droplet className="h-4 w-4" />}
        color={color}
      />
      <KPICard
        title="Émissions de GES"
        value={`${
          getLatestData(mockData.ghgEmissions, selectedYear).scope1 +
          getLatestData(mockData.ghgEmissions, selectedYear).scope2 +
          getLatestData(mockData.ghgEmissions, selectedYear).scope3
        } tCO2e`}
        change={-8.5}
        trend="down"
        icon={<Factory className="h-4 w-4" />}
        color={color}
      />
      <KPICard
        title="Intensité des Émissions de GES"
        value={`${
          getLatestData(mockData.ghgIntensity, selectedYear).value
        } tCO2e/M€`}
        change={-9.5}
        trend="down"
        icon={<Factory className="h-4 w-4" />}
        color={color}
      />
      <KPICard
        title="Déchets"
        value={`${
          getLatestData(mockData.waste, selectedYear).industrial +
          getLatestData(mockData.waste, selectedYear).recyclable +
          getLatestData(mockData.waste, selectedYear).hazardous
        } tonnes`}
        change={-2.2}
        trend="down"
        icon={<Recycle className="h-4 w-4" />}
        color={color}
      />
      <KPICard
        title="Matériaux Recyclés"
        value={`${
          mockData.materials.find((item) => item.name === "Recyclé")?.value
        }%`}
        description="du total des matériaux"
        icon={<Recycle className="h-4 w-4" />}
        color={color}
      />
      <KPICard
        title="Biodiversité"
        value="En cours"
        description="Programmes de protection"
        icon={<Leaf className="h-4 w-4" />}
        color={color}
      />
    </div>
  );
}
