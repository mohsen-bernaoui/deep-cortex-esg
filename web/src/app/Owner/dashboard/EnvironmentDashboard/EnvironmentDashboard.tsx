import { useState, Suspense, lazy } from "react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import Kpi from "./Cards/KPI";
import Footer from "./Footer";

// Lazy load chart components
const EnergyConsumption = lazy(() => import("./Charts/Energy-Consumption"));
const EnergyMix = lazy(() => import("./Charts/Energy-Mix"));
const GhgEmissions = lazy(() => import("./Charts/Ghg-Emissions"));
const GhgIntensity = lazy(() => import("./Charts/Ghg-Intensity"));
const WaterConsumption = lazy(() => import("./Charts/Water-Consumption"));
const Waste = lazy(() => import("./Charts/Waste"));

interface EnvironmentDashboardProps {
  readonly color: string;
}

export default function EnvironmentDashboard({
  color,
}: EnvironmentDashboardProps) {
  const [selectedYear, setSelectedYear] = useState("2022");

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <Select value={selectedYear} onValueChange={setSelectedYear}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Sélectionner l'année" />
          </SelectTrigger>
          <SelectContent>
            {[2018, 2019, 2020, 2021, 2022].map((year) => (
              <SelectItem key={year} value={year.toString()}>
                {year}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <Kpi selectedYear={selectedYear} color={color} />
      </div>

      <div className="grid gap-6 md:grid-cols-2 ">
        {/* Wrap each chart component with Suspense */}
        <Suspense fallback={<div>Loading Energy Consumption...</div>}>
          <EnergyConsumption color={color} />
        </Suspense>

        <Suspense fallback={<div>Loading Energy Mix...</div>}>
          <EnergyMix color={color} />
        </Suspense>

        <Suspense fallback={<div>Loading GHG Emissions...</div>}>
          <GhgEmissions color={color} />
        </Suspense>

        <Suspense fallback={<div>Loading GHG Intensity...</div>}>
          <GhgIntensity color={color} />
        </Suspense>

        <Suspense fallback={<div>Loading Water Consumption...</div>}>
          <WaterConsumption color={color} />
        </Suspense>

        <Suspense fallback={<div>Loading Waste...</div>}>
          <Waste color={color} />
        </Suspense>
      </div>

      <div>
        <Footer />
      </div>
    </div>
  );
}
