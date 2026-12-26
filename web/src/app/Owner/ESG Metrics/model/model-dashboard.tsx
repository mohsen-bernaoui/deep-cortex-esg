import type React from "react";
import { useParams } from "react-router-dom";
import { useFetchCategoryMetrics } from "@/Hooks/Service/ESG Metrics/Company";
import { useReportStore } from "@/lib/report-store";
import { ESGMetricsDisplay } from "./esg-metrics-display";
import { useAppSelector } from "@/Redux/Store";

const ModelDashboard: React.FC = () => {
  const { category, modelPath, targetName } = useParams<{
    category: string;
    modelPath: string;
    targetName: string;
  }>();

  const { isLoading, refetch } = useFetchCategoryMetrics({
    category: category ?? "",
    model_path: modelPath ? decodeURIComponent(modelPath) : undefined,
    target_name: targetName ? decodeURIComponent(targetName) : undefined,
  });

  const { addToReport } = useReportStore();

  // Get the model data based on category
  const environmentData = useAppSelector(
    (state) => state.EnvironmentMetrics.currentEnvironment
  );
  const socialData = useAppSelector(
    (state) => state.SocialMetrics.currentSocial
  );
  const governanceData = useAppSelector(
    (state) => state.GovernanceMetrics.currentGovernance
  );

  const getModelData = () => {
    if (category === "environment") {
      return environmentData;
    } else if (category === "social") {
      return socialData;
    } else if (category === "governance") {
      return governanceData;
    }
    return null;
  };

  const modelData = getModelData();

  const handleAddToReport = (componentId: string, title: string) => {
    addToReport({
      id: componentId,
      title: `${title} - ${modelData?.target_name || "Modèle"}`,
      category: category || "model", // Keep the original category (environment/social/governance)
      type: "chart",
      modelPath: modelPath,
      targetName: targetName,
      isModelSpecific: true,
      modelData: modelData,
    });
  };

  const getCategoryColor = () => {
    switch (category) {
      case "environment":
        return "text-green-600";
      case "social":
        return "text-blue-600";
      case "governance":
        return "text-purple-600";
      default:
        return "text-gray-600";
    }
  };

  const getCategoryBgColor = () => {
    switch (category) {
      case "environment":
        return "bg-green-100 text-green-800";
      case "social":
        return "bg-blue-100 text-blue-800";
      case "governance":
        return "bg-purple-100 text-purple-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <ESGMetricsDisplay
      isLoading={isLoading}
      refetch={refetch}
      modelData={modelData}
      category={category ?? ""}
      handleAddToReport={handleAddToReport}
      getCategoryColor={getCategoryColor}
      getCategoryBgColor={getCategoryBgColor}
    />
  );
};

export default ModelDashboard;
