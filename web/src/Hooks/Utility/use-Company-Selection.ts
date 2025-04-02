// src/hooks/useCompanySelection.ts
import { useState, useEffect } from "react";
import { useGetCompanyIds } from "@/Hooks/Service/Owner/Use-Company";
import { UserId } from "@/LocalStorageUtils/Local Storage Utils";

export const useCompanySelection = () => {
    const userId = UserId() as string;
    const { data: companyIdsData, isLoading } = useGetCompanyIds(userId);
    const [selectedCompanyId, setSelectedCompanyId] = useState<string | null>(null);

    // Load from localStorage or set first company ID on initial render
    useEffect(() => {
        const savedCompanyId = localStorage.getItem('selectedCompanyId');
        const availableCompanyIds = companyIdsData?.companyIds?.Company || [];

        if (savedCompanyId && availableCompanyIds.includes(savedCompanyId)) {
            setSelectedCompanyId(savedCompanyId);
        } else if (availableCompanyIds.length > 0) {
            setSelectedCompanyId(availableCompanyIds[0]);
        }
    }, [companyIdsData]);

    // Update localStorage whenever selectedCompanyId changes
    useEffect(() => {
        if (selectedCompanyId) {
            localStorage.setItem('selectedCompanyId', selectedCompanyId);
        } else {
            localStorage.removeItem('selectedCompanyId');
        }
    }, [selectedCompanyId]);

    return {
        selectedCompanyId,
        setSelectedCompanyId,
        companyIds: companyIdsData?.companyIds?.Company || [],
        userId: userId,
        isLoading
    };
};