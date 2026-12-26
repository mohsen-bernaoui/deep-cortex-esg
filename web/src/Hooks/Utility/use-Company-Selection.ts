import { useState, useEffect, useMemo } from "react";
import { UserId } from "@/LocalStorageUtils/Local Storage Utils";
import { useGetCompanyById, useGetCompanyDetailsbyId } from "../Service/Commen/Use-Validation";

export const useCompanySelection = () => {
    const userId = UserId() as string;
    const { data: companyIdsData, isLoading } = useGetCompanyDetailsbyId(userId);
    const [selectedCompanyId, setSelectedCompanyId] = useState<string | null>(null);

    const companyIds = useMemo(() => companyIdsData?.Companies || [], [companyIdsData]);

    const { refetch: fetchCompanyData } = useGetCompanyById(selectedCompanyId as string);

    useEffect(() => {
        const savedCompanyId = localStorage.getItem("selectedCompanyId");

        if (savedCompanyId && companyIds.includes(savedCompanyId)) {
            setSelectedCompanyId(savedCompanyId);
        } else if (companyIds.length > 0) {
            setSelectedCompanyId(companyIds[0]);
        } else {
            console.log('[useCompanySelection] No company IDs available');
        }
    }, [companyIds]);

    useEffect(() => {
        if (selectedCompanyId) {
            const previousCompanyId = localStorage.getItem("selectedCompanyId");
            if (previousCompanyId !== selectedCompanyId) {
                localStorage.setItem("selectedCompanyId", selectedCompanyId);
                fetchCompanyData();
            }
        } else {
            localStorage.removeItem("selectedCompanyId");
        }
    }, [selectedCompanyId, fetchCompanyData]);

    return {
        selectedCompanyId,
        setSelectedCompanyId,
        companyIds,
        userId,
        isLoading,
    };
};