import { BaseModelMetrics } from "../BaseModelMetrics";

export interface GovernanceSpecificData {
    category: string;
    subcategory: string;
    gri_reference: string;
}

export interface Governance extends BaseModelMetrics {
    category: 'governance';
    governanceSpecificData: GovernanceSpecificData;
}