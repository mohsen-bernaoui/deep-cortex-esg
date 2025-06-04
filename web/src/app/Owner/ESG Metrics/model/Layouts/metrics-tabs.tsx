
import type React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import OverviewTab from "../tabs/overview-tab";
import HistoricalTab from "../tabs/historical-tab";
import ModelsTab from "../tabs/models-tab";
import ForecastsTab from "../tabs/forecasts-tab";
import FeaturesTab from "../tabs/features-tab";

interface MetricsTabsProps {
  activeTab: string;
  onTabChange: (value: string) => void;
  modelData: any;
  category: string;
  onAddToReport: (componentId: string, title: string) => void;
}

const MetricsTabs: React.FC<MetricsTabsProps> = ({
  activeTab,
  onTabChange,
  modelData,
  category,
  onAddToReport,
}) => {
  return (
    <Tabs value={activeTab} onValueChange={onTabChange} className="space-y-4">
      <TabsList className="grid grid-cols-2 md:grid-cols-5 lg:w-[800px]">
        <TabsTrigger value="apercu">Aperçu</TabsTrigger>
        <TabsTrigger value="historique">Historique</TabsTrigger>
        <TabsTrigger value="modeles">Modèles</TabsTrigger>
        <TabsTrigger value="previsions">Prévisions</TabsTrigger>
        <TabsTrigger value="caracteristiques">Caractéristiques</TabsTrigger>
      </TabsList>

      <TabsContent value="apercu" className="space-y-4">
        <OverviewTab
          modelData={modelData}
          category={category}
          onAddToReport={onAddToReport}
        />
      </TabsContent>

      <TabsContent value="historique" className="space-y-4">
        <HistoricalTab modelData={modelData} onAddToReport={onAddToReport} />
      </TabsContent>

      <TabsContent value="modeles" className="space-y-4">
        <ModelsTab modelData={modelData} onAddToReport={onAddToReport} />
      </TabsContent>

      <TabsContent value="previsions" className="space-y-4">
        <ForecastsTab modelData={modelData} onAddToReport={onAddToReport} />
      </TabsContent>

      <TabsContent value="caracteristiques" className="space-y-4">
        <FeaturesTab modelData={modelData} onAddToReport={onAddToReport} />
      </TabsContent>
    </Tabs>
  );
};

export default MetricsTabs;
