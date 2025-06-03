

import type React from "react";
import { useState } from "react";
import { CategorySpecificMetrics } from "./category-specific-metrics";
import MetricsHeader from "./Layouts/metrics-header";
import MetricsSummaryCards from "./Layouts/metrics-summary-cards";
import MetricsTabs from "./Layouts/metrics-tabs";
import LoadingState from "./Layouts/loading-state";
import EmptyState from "./Layouts/empty-state";

interface ESGMetricsDisplayProps {
  isLoading: boolean;
  refetch: () => void;
  modelData: any;
  category: string;
  handleAddToReport: (componentId: string, title: string) => void;
  getCategoryColor: () => string;
  getCategoryBgColor: () => string;
}

export const ESGMetricsDisplay: React.FC<ESGMetricsDisplayProps> = ({
  isLoading,
  refetch,
  modelData,
  category,
  handleAddToReport,
  getCategoryColor,
  getCategoryBgColor,
}) => {
  const [activeTab, setActiveTab] = useState("apercu");

  if (isLoading) {
    return <LoadingState />;
  }

  if (!modelData) {
    return <EmptyState onRefresh={refetch} />;
  }

  const getCategorySpecificData = () => {
    if (category === "environment") {
      return modelData.environmentSpecificData;
    } else if (category === "social") {
      return modelData.socialSpecificData;
    } else if (category === "governance") {
      return modelData.governanceSpecificData;
    }
    return null;
  };

  const categorySpecificData = getCategorySpecificData();
  const categoryColor = getCategoryColor();
  const categoryBgColor = getCategoryBgColor();

  return (
    <div className="space-y-6">
      <MetricsHeader
        modelData={modelData}
        category={category}
        categoryColor={categoryColor}
        categoryBgColor={categoryBgColor}
        onRefresh={refetch}
      />

      {categorySpecificData && (
        <CategorySpecificMetrics
          data={categorySpecificData}
          category={category}
          categoryColor={categoryColor}
          categoryBgColor={categoryBgColor}
        />
      )}

      <MetricsSummaryCards modelData={modelData} />

      <MetricsTabs
        activeTab={activeTab}
        onTabChange={setActiveTab}
        modelData={modelData}
        category={category}
        onAddToReport={handleAddToReport}
      />
    </div>
  );
};
