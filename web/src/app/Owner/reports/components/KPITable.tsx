import { useState } from "react";
import {
  ArrowUpIcon,
  ArrowDownIcon,
  MinusIcon,
  PlusCircle,
  AlertTriangle,
  BarChart2,
} from "lucide-react";
import { ESGBadge } from "./ESGBadge";
import { MiniChart } from "./MiniChart";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { DashboardCharts } from "./DashboardCharts";
import { Toast } from "@/components/ui/toast";

const initialKpiData = [
  {
    id: 1,
    name: "Émissions de CO2",
    value: 50,
    unit: "tonnes",
    trend: "down",
    type: "E",
    chartData: [{ value: 60 }, { value: 55 }, { value: 50 }],
    target: 45,
    benchmark: 55,
  },
  {
    id: 2,
    name: "Diversité des employés",
    value: 35,
    unit: "%",
    trend: "up",
    type: "S",
    chartData: [{ value: 30 }, { value: 32 }, { value: 35 }],
    target: 40,
    benchmark: 33,
  },
  {
    id: 3,
    name: "Transparence financière",
    value: 95,
    unit: "%",
    trend: "up",
    type: "G",
    chartData: [{ value: 90 }, { value: 92 }, { value: 95 }],
    target: 100,
    benchmark: 90,
  },
];

const additionalKpis = [
  { name: "Consommation d'eau", type: "E", unit: "m³" },
  { name: "Égalité salariale", type: "S", unit: "%" },
  { name: "Indépendance du conseil", type: "G", unit: "%" },
];

export function KPITable() {
  const [kpiData, setKpiData] = useState(initialKpiData);

  const addKpi = (newKpi: any) => {
    const randomValue = Math.floor(Math.random() * 100);
    const randomTrend = Math.random() > 0.5 ? "up" : "down";
    const newKpiData = {
      id: kpiData.length + 1,
      ...newKpi,
      value: randomValue,
      trend: randomTrend,
      chartData: [
        { value: randomValue - 10 },
        { value: randomValue - 5 },
        { value: randomValue },
      ],
      target: randomValue + 5,
      benchmark: randomValue - 5,
    };
    setKpiData([...kpiData, newKpiData]);
    Toast({
      title: "KPI ajouté",
      description: `${newKpi.name} a été ajouté avec succès.`,
    });
  };

  const getTrendIcon = (trend: string) => {
    if (trend === "up")
      return <ArrowUpIcon className="w-5 h-5 text-green-500" />;
    if (trend === "down")
      return <ArrowDownIcon className="w-5 h-5 text-red-500" />;
    return <MinusIcon className="w-5 h-5 text-yellow-500" />;
  };

  const getKpiColor = (type: string) => {
    if (type === "E") return "#10B981";
    if (type === "S") return "#3B82F6";
    return "#EF4444";
  };

  return (
    <div className="space-y-6">
      {["E", "S", "G"].map((category) => (
        <div key={category} className=" rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center space-x-2">
            <ESGBadge
              type={category as "E" | "S" | "G"}
              label={
                category === "E"
                  ? "Environnement"
                  : category === "S"
                  ? "Social"
                  : "Gouvernance"
              }
            />
            {category === "E" && (
              <AlertTriangle
                className="w-5 h-5 text-yellow-500"
                title="Attention: Émissions de CO2 en hausse"
              />
            )}
          </h3>
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left pb-2">KPI</th>
                  <th className="text-left pb-2">Valeur</th>
                  <th className="text-left pb-2">Évolution</th>
                  <th className="text-left pb-2">Tendance</th>
                  <th className="text-left pb-2">Cible</th>
                  <th className="text-left pb-2">Benchmark</th>
                  <th className="text-left pb-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {kpiData
                  .filter((kpi) => kpi.type === category)
                  .map((kpi) => (
                    <tr key={kpi.id} className="border-b last:border-b-0">
                      <td className="py-3 pr-4">{kpi.name}</td>
                      <td className="py-3 pr-4">
                        {kpi.value} {kpi.unit}
                      </td>
                      <td className="py-3 pr-4">
                        <MiniChart
                          data={kpi.chartData}
                          color={getKpiColor(kpi.type)}
                        />
                      </td>
                      <td className="py-3 pr-4">{getTrendIcon(kpi.trend)}</td>
                      <td className="py-3 pr-4">
                        {kpi.target} {kpi.unit}
                      </td>
                      <td className="py-3 pr-4">
                        {kpi.benchmark} {kpi.unit}
                      </td>
                      <td className="py-3 pr-4">
                        <Drawer>
                          <DrawerTrigger asChild>
                            <Button variant="outline" size="icon">
                              <BarChart2 className="h-4 w-4" />
                            </Button>
                          </DrawerTrigger>
                          <DrawerContent className="w-screen max-w-full h-[80vh]">
                            <DrawerHeader className="text-left">
                              <DrawerTitle className="text-2xl font-bold">
                                Détails du KPI : {kpi.name}
                              </DrawerTitle>
                              <DrawerDescription>
                                Analyse détaillée et évolution du KPI
                              </DrawerDescription>
                            </DrawerHeader>
                            <div className="p-6 overflow-y-auto h-full">
                              <DashboardCharts kpi={kpi} />
                            </div>
                            <DrawerFooter className="pt-2">
                              <DrawerClose asChild>
                                <Button variant="outline">Fermer</Button>
                              </DrawerClose>
                            </DrawerFooter>
                          </DrawerContent>
                        </Drawer>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
      <div className="flex items-center space-x-2">
        <Select onValueChange={(value) => addKpi(JSON.parse(value))}>
          <SelectTrigger className="w-[200px]">
            <SelectValue placeholder="Ajouter un KPI" />
          </SelectTrigger>
          <SelectContent>
            {additionalKpis.map((kpi, index) => (
              <SelectItem key={index} value={JSON.stringify(kpi)}>
                {kpi.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button
          onClick={() => {}}
          className="bg-green-500 hover:bg-green-600 text-white"
        >
          <PlusCircle className="w-4 h-4 mr-2" />
          Ajouter
        </Button>
      </div>
    </div>
  );
}
