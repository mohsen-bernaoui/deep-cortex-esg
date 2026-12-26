import { useAppSelector } from "@/Redux/Store";
import { useFetchESGMetrics, useFetchESGMetricById } from "@/Hooks/Service/ESG Metrics/Company";

export const useModelData = (item: any) => {
    useFetchESGMetrics();
    const currentMetricsArray = useAppSelector((state) => state.EsgMetrics.currentMetrics)
    const currentMetrics = currentMetricsArray ?? null;
    const { isLoading, refetch } = useFetchESGMetricById({
        id: currentMetrics?._id ?? "",
    });
    const environmentData = useAppSelector((state) => state.EnvironmentMetrics.environments)
    const socialData = useAppSelector((state) => state.SocialMetrics.socials)
    const governanceData = useAppSelector((state) => state.GovernanceMetrics.governances)

    const getModelData = () => {
        if (item.category === "environment") {
            return environmentData
        } else if (item.category === "social") {
            return socialData
        } else if (item.category === "governance") {
            return governanceData
        } else if (item.category === "general") {
            return currentMetricsArray
        }
        return null
    }

    const modelData = getModelData();

    return { modelData, isLoading, refetch };
};