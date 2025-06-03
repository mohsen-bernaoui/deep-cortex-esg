import type React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import OverviewTab from "../tabs/overview-tab";
import ComparisonTab from "../tabs/comparison-tab";
import TimelineTab from "../tabs/timeline-tab";
import QualityTab from "../tabs/quality-tab";

interface DashboardTabsProps {
  currentMetrics: any;
  onAddToReport: (componentId: string, title: string) => void;
}

const DashboardTabs: React.FC<DashboardTabsProps> = ({
  currentMetrics,
  onAddToReport,
}) => {
  return (
    <Tabs defaultValue="overview" className="space-y-6">
      <TabsList>
        <TabsTrigger value="overview">Vue d'ensemble</TabsTrigger>
        <TabsTrigger value="comparison">Comparaison</TabsTrigger>
        <TabsTrigger value="timeline">Évolution</TabsTrigger>
        <TabsTrigger value="quality">Qualité des données</TabsTrigger>
      </TabsList>

      <TabsContent value="overview" className="space-y-6">
        <OverviewTab
          currentMetrics={currentMetrics}
          onAddToReport={onAddToReport}
        />
      </TabsContent>

      <TabsContent value="comparison" className="space-y-6">
        <ComparisonTab
          currentMetrics={currentMetrics}
          onAddToReport={onAddToReport}
        />
      </TabsContent>

      <TabsContent value="timeline" className="space-y-6">
        <TimelineTab
          currentMetrics={currentMetrics}
          onAddToReport={onAddToReport}
        />
      </TabsContent>

      <TabsContent value="quality" className="space-y-6">
        <QualityTab
          currentMetrics={currentMetrics}
          onAddToReport={onAddToReport}
        />
      </TabsContent>
    </Tabs>
  );
};

export default DashboardTabs;
