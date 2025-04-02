import { useState } from "react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { InvestissementCommunautaire } from "./Charts/InvestissementCommunautaire";
import { ExecutiveCompensation } from "./Charts/ExecutiveCompensation";
import { EthicsAntiCorruption } from "./Charts/EthicsAntiCorruption";
import { DataPrivacy } from "./Charts/DataPrivacy";
import Kpi from "./Cards/KPI";
import Footer from "./Footer";
import BoardDiversity from "./Charts/Board-Diversity";
import BoardIndependence from "./Charts/Board-Independence";
import SupplierAssessment from "./Charts/Supplier-Assessment";
import EthicsViolations from "./Charts/Ethics-Violations";
import DataBreaches from "./Charts/DataBreaches";

interface GovernanceDashboardProps {
  color: string;
}

export default function GovernanceDashboard({
  color,
}: GovernanceDashboardProps) {
  const [selectedYear, setSelectedYear] = useState("2022");
  const [selectedRegion, setSelectedRegion] = useState("Global");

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

      <div className="grid gap-6 md:grid-cols-2">
        <BoardDiversity color={color} />

        <BoardIndependence color={color} />

        <SupplierAssessment color={color} />

        <EthicsViolations color={color} />

        <DataBreaches color={color} />

        <InvestissementCommunautaire
          year={selectedYear}
          region={selectedRegion}
          color={color}
        />
        <ExecutiveCompensation year={selectedYear} />
        <EthicsAntiCorruption
          year={selectedYear}
          region={selectedRegion}
          colors={color}
        />
        <DataPrivacy
          year={selectedYear}
          region={selectedRegion}
          colors={color}
        />
      </div>

      <Footer />
    </div>
  );
}
