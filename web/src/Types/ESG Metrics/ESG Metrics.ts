import { Environment } from "./Environment/Environment";
import { Governance } from "./Governance/Governance";
import { Social } from "./Social/Social";

export interface Metadata {
    generated_at: Date;
    data_quality_score: number;
    data_completeness: number;
}

export interface ESGMetrics {
    _id?: string;
    company: string;
    year: number;
    quarter: 1 | 2 | 3 | 4;
    environment_metrics: string[] | Environment[];
    social_metrics: string[] | Social[];
    governance_metrics: string[] | Governance[];
    environment_score: number;
    social_score: number;
    governance_score: number;
    overall_esg_score: number;
    metadata: Metadata;
    createdAt?: Date;
    updatedAt?: Date;
}