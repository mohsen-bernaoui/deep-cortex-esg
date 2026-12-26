import { BaseModelMetrics } from "../BaseModelMetrics";

export interface EnvironmentSpecificData {
    category: string;
    subcategory: string;
    gri_reference: string;
}

export interface Environment extends BaseModelMetrics {
    category: 'environment';
    environmentSpecificData: EnvironmentSpecificData;
}
