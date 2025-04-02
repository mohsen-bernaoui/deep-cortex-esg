

import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { WorkforceDiversity } from "./Charts/WorkforceDiversity";
import { SanteEtSecuriteAuTravail } from "./Charts/OccupationalHealth";
import Kpi from "./Cards/KPI";
import GenderPayGap from "./Charts/Gender-PayGap";
import Employment from "./Charts/Employment";
import Diversity from "./Charts/Diversity";
import WorkAccidents from "./Charts/Work-Accidents";
import Training from "./Charts/Training";
import CommunityInvestment from "./Charts/Community-Investment";
import Footer from "./Footer";

interface SocialDashboardProps {
  color: string;
}

export default function SocialDashboard({ color }: SocialDashboardProps) {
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
        <GenderPayGap color={color} />

        <Employment color={color} />

        <Diversity color={color} />

        <WorkAccidents color={color} />

        <Training color={color} />

        <CommunityInvestment color={color} />

        <WorkforceDiversity annee={selectedYear} region={selectedRegion} />

        <SanteEtSecuriteAuTravail
          annee={selectedYear}
          region={selectedRegion}
        />
      </div>

      <Footer />
    </div>
  );
}
