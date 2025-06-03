import type React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import OverviewTab from "../tabs/overview-tab";
import MetricsTab from "../tabs/metrics-tab";
import ForecastsTab from "../tabs/forecasts-tab";
import PerformanceTab from "../tabs/performance-tab";

interface DashboardTabsProps {
  currentMetrics: any;
  environments: any[];
  onAddToReport: (componentId: string, title: string) => void;
}

const DashboardTabs: React.FC<DashboardTabsProps> = ({
  currentMetrics,
  environments,
  onAddToReport,
}) => {
  return (
    <Tabs defaultValue="overview" className="space-y-6">
      <TabsList>
        <TabsTrigger value="overview">Vue d'ensemble</TabsTrigger>
        <TabsTrigger value="metrics">Métriques</TabsTrigger>
        <TabsTrigger value="forecasts">Prévisions</TabsTrigger>
        <TabsTrigger value="performance">Performance</TabsTrigger>
      </TabsList>

      <TabsContent value="overview" className="space-y-6">
        <OverviewTab
          currentMetrics={currentMetrics}
          environments={environments}
          onAddToReport={onAddToReport}
        />
      </TabsContent>

      <TabsContent value="metrics" className="space-y-6">
        <MetricsTab environments={environments} onAddToReport={onAddToReport} />
      </TabsContent>

      <TabsContent value="forecasts" className="space-y-6">
        <ForecastsTab
          environments={environments}
          onAddToReport={onAddToReport}
        />
      </TabsContent>

      <TabsContent value="performance" className="space-y-6">
        <PerformanceTab
          environments={environments}
          onAddToReport={onAddToReport}
        />
      </TabsContent>
    </Tabs>
  );
};

export default DashboardTabs;
