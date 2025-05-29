import { useAppSelector } from "@/Redux/Store"
import { useMemo } from "react"

export const useReportData = () => {
    const environmentData = useAppSelector((state) => state.EnvironmentMetrics.currentEnvironment)
    const socialData = useAppSelector((state) => state.SocialMetrics.currentSocial)
    const governanceData = useAppSelector((state) => state.GovernanceMetrics.currentGovernance)

    const getModelDataByCategory = useMemo(
        () => (category: string) => {
            switch (category) {
                case "environment":
                    return environmentData
                case "social":
                    return socialData
                case "governance":
                    return governanceData
                default:
                    return environmentData || socialData || governanceData
            }
        },
        [environmentData, socialData, governanceData],
    )

    const hasAnyData = useMemo(
        () => Boolean(environmentData || socialData || governanceData),
        [environmentData, socialData, governanceData],
    )

    return {
        environmentData,
        socialData,
        governanceData,
        getModelDataByCategory,
        hasAnyData,
    }
}
