import { useEffect } from "react";
import { useReportStore } from "@/lib/report-store";

import { LoadingState } from "./Loader/LoadingState";
import { NoData } from "./NoData/NoData";
import { EnvironmentComponents } from "./Switch/EnvironmentComponents";
import { SocialComponents } from "./Switch/SocialComponents";
import { GovernanceComponents } from "./Switch/GovernanceComponents";
import { ESGComponents } from "./Switch/ESGComponents";
import { useModelData } from "./Model Data/useModelData";
import { ModelComponents } from "./Switch/ModelComponents";

interface ReportComponentRendererProps {
  item: any;
}

export function ReportComponentRenderer({
  item,
}: ReportComponentRendererProps) {
  console.log("🚀 ~ item:", item);
  const { modelData, isLoading, refetch } = useModelData(item);
  const { updateReportItemData } = useReportStore();

  useEffect(() => {
    if (modelData && !isLoading) {
      updateReportItemData(item.id, modelData);
    }
  }, [modelData, isLoading, item.id, updateReportItemData]);

  useEffect(() => {
    refetch();
  }, [refetch]);

  // Handle model-specific components first
  if (item.isModelSpecific) {
    // Use the stored modelData from the item, or fall back to fetched data
    const modelDataToUse = item.modelData ?? modelData;
    return <ModelComponents item={item} modelData={modelDataToUse} />;
  }

  if (isLoading) return <LoadingState />;
  if (!modelData) return <NoData />;

  // Delegate to category-specific renderers
  switch (item.category) {
    case "environment":
      return <EnvironmentComponents item={item} modelData={modelData} />;
    case "social":
      return <SocialComponents item={item} modelData={modelData} />;
    case "governance":
      return <GovernanceComponents item={item} modelData={modelData} />;
    case "general":
      return <ESGComponents item={item} modelData={modelData} />;
    case "model":
      const modelDataToUse = item.modelData ?? modelData;
      return <ModelComponents item={item} modelData={modelDataToUse} />;
    default:
      return <div>Unknown category: {item.category}</div>;
  }
}
