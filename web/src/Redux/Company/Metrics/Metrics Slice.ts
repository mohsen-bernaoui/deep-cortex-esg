import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface MetricsData {
    employeeCount: number;
    employeeGrowth: number;
    documentCount: number;
    documentGrowth: number;
    validationRate: number;
    validationRateChange: number;
    esgScore: number;
    esgScoreChange: number;
    documentTrend: { date: string; count: number }[];
    documentDistribution: { name: string; value: number }[];
    documentActivity: { date: string; uploaded: number; validated: number }[];
    esgScores: { category: string; score: number; average: number }[];
    employeeTrend: { date: string; count: number }[];
}

interface MetricsState {
    data: MetricsData | null;
    loading: boolean;
    error: string | null;
    period: string;
}

const initialState: MetricsState = {
    data: null,
    loading: false,
    error: null,
    period: "30j",
};

const metricsSlice = createSlice({
    name: "metrics",
    initialState,
    reducers: {
        setMetricsData: (state, action: PayloadAction<MetricsData>) => {
            state.data = action.payload;
            state.loading = false;
            state.error = null;
        },
        setMetricsPeriod: (state, action: PayloadAction<string>) => {
            state.period = action.payload;
        },
        setMetricsLoading: (state, action: PayloadAction<boolean>) => {
            state.loading = action.payload;
        },
        setMetricsError: (state, action: PayloadAction<string>) => {
            state.error = action.payload;
            state.loading = false;
        },
        clearMetricsError: (state) => {
            state.error = null;
        },
    },
});

export const {
    setMetricsData,
    setMetricsPeriod,
    setMetricsLoading,
    setMetricsError,
    clearMetricsError,
} = metricsSlice.actions;

export default metricsSlice.reducer;
