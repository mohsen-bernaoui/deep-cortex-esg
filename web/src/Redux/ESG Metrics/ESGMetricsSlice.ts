import { ESGMetrics } from '@/Types/ESG Metrics/ESG Metrics';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface ESGMetricsState {
    metrics: ESGMetrics[];
    currentMetrics: ESGMetrics | null;
    loading: boolean;
    error: string | null;
}
const initialState: ESGMetricsState = {
    metrics: [],
    currentMetrics: null,
    loading: false,
    error: null,
};

const esgMetricsSlice = createSlice({
    name: 'esgMetrics',
    initialState,
    reducers: {
        setMetrics: (state, action: PayloadAction<ESGMetrics[]>) => {
            state.metrics = action.payload;
            state.error = null;
        },
        addMetrics: (state, action: PayloadAction<ESGMetrics>) => {
            const exists = state.metrics.some(
                m => m.company === action.payload.company &&
                    m.year === action.payload.year &&
                    m.quarter === action.payload.quarter
            );
            if (!exists) {
                state.metrics.push(action.payload);
            }
        },
        updateMetrics: (state, action: PayloadAction<ESGMetrics>) => {
            const index = state.metrics.findIndex(
                m => m._id === action.payload._id ||
                    (m.company === action.payload.company &&
                        m.year === action.payload.year &&
                        m.quarter === action.payload.quarter)
            );
            if (index !== -1) {
                state.metrics[index] = action.payload;
            }
        },
        deleteMetrics: (state, action: PayloadAction<string>) => {
            state.metrics = state.metrics.filter(m => m._id !== action.payload);
        },
        setCurrentMetrics: (state, action: PayloadAction<ESGMetrics | null>) => {
            state.currentMetrics = action.payload;
        },
        setLoading: (state, action: PayloadAction<boolean>) => {
            state.loading = action.payload;
        },
        setError: (state, action: PayloadAction<string>) => {
            state.error = action.payload;
        },
        clearMetrics: (state) => {
            state.metrics = [];
            state.currentMetrics = null;
            state.error = null;
        },
    },
});

export const {
    setMetrics,
    addMetrics,
    updateMetrics,
    deleteMetrics,
    setCurrentMetrics,
    setLoading,
    setError,
    clearMetrics,
} = esgMetricsSlice.actions;

export default esgMetricsSlice.reducer;