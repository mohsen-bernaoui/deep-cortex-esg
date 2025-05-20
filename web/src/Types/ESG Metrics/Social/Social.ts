import { BaseModelMetrics } from "../BaseModelMetrics";

export interface SocialSpecificData {
    category: string;
    subcategory: string;
    gri_reference: string;
}

export interface Social extends BaseModelMetrics {
    category: 'social';
    socialSpecificData: SocialSpecificData;
}