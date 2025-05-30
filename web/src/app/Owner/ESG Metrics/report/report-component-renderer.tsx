import { useEffect } from "react";
import { useReportStore } from "@/lib/report-store";

import { LoadingState } from "./Loader/LoadingState";
import { NoData } from "./NoData/NoData";
import { EnvironmentComponents } from "./Switch/EnvironmentComponents";
import { SocialComponents } from "./Switch/SocialComponents";
import { GovernanceComponents } from "./Switch/GovernanceComponents";
import { ESGComponents } from "./Switch/ESGComponents";
import { useModelData } from "./Model Data/useModelData";

interface ReportComponentRendererProps {
  item: any;
}

export function ReportComponentRenderer({
  item,
}: ReportComponentRendererProps) {
  const { modelData, isLoading, refetch } = useModelData(item);
  console.log("🚀 ~ modelData:", modelData)
  const { updateReportItemData } = useReportStore();

  useEffect(() => {
    if (modelData && !isLoading) {
      updateReportItemData(item.id, modelData);
    }
  }, [modelData, isLoading, item.id, updateReportItemData]);

  useEffect(() => {
    refetch();
  }, [refetch]);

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
    default:
      return <ESGComponents item={item} modelData={modelData} />;
  }
}
