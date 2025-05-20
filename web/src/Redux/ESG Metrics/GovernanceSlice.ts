import { Governance } from '@/Types/ESG Metrics/Governance/Governance';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface GovernanceState {
    governances: Governance[];
    currentGovernance: Governance | null;
    loading: boolean;
    error: string | null;
}

const initialState: GovernanceState = {
    governances: [],
    currentGovernance: null,
    loading: false,
    error: null,
};

const governanceSlice = createSlice({
    name: 'governance',
    initialState,
    reducers: {
        setGovernances: (state, action: PayloadAction<Governance[]>) => {
            state.governances = action.payload;
            state.error = null;
        },
        addGovernance: (state, action: PayloadAction<Governance>) => {
            const exists = state.governances.some(
                gov => gov.model_path === action.payload.model_path &&
                    gov.target_name === action.payload.target_name
            );
            if (!exists) {
                state.governances.push(action.payload);
            }
        },
        updateGovernance: (state, action: PayloadAction<Governance>) => {
            const index = state.governances.findIndex(
                gov => gov._id === action.payload._id ||
                    (gov.model_path === action.payload.model_path &&
                        gov.target_name === action.payload.target_name)
            );
            if (index !== -1) {
                state.governances[index] = action.payload;
            }
        },
        deleteGovernance: (state, action: PayloadAction<string>) => {
            state.governances = state.governances.filter(gov => gov._id !== action.payload);
        },
        setCurrentGovernance: (state, action: PayloadAction<Governance | null>) => {
            state.currentGovernance = action.payload;
        },
        setLoading: (state, action: PayloadAction<boolean>) => {
            state.loading = action.payload;
        },
        setError: (state, action: PayloadAction<string>) => {
            state.error = action.payload;
        },
        clearGovernances: (state) => {
            state.governances = [];
            state.currentGovernance = null;
            state.error = null;
        },
    },
});

export const {
    setGovernances,
    addGovernance,
    updateGovernance,
    deleteGovernance,
    setCurrentGovernance,
    setLoading,
    setError,
    clearGovernances,
} = governanceSlice.actions;

export default governanceSlice.reducer;