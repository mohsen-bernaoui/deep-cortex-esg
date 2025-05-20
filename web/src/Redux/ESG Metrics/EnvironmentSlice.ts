import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Environment } from '@/Types/ESG Metrics/Environment/Environment';

export interface EnvironmentState {
    environments: Environment[];
    currentEnvironment: Environment | null;
    loading: boolean;
    error: string | null;
}

const initialState: EnvironmentState = {
    environments: [],
    currentEnvironment: null,
    loading: false,
    error: null,
};

const environmentSlice = createSlice({
    name: 'environment',
    initialState,
    reducers: {
        // Set all environments
        setEnvironments: (state, action: PayloadAction<Environment[]>) => {
            state.environments = action.payload;
            state.error = null;
        },
        // Add a new environment
        addEnvironment: (state, action: PayloadAction<Environment>) => {
            const exists = state.environments.some(
                env => env.model_path === action.payload.model_path &&
                    env.target_name === action.payload.target_name
            );
            if (!exists) {
                state.environments.push(action.payload);
            }
        },
        // Update an existing environment
        updateEnvironment: (state, action: PayloadAction<Environment>) => {
            const index = state.environments.findIndex(
                env => env._id === action.payload._id ||
                    (env.model_path === action.payload.model_path &&
                        env.target_name === action.payload.target_name)
            );
            if (index !== -1) {
                state.environments[index] = action.payload;
            }
        },
        // Delete an environment
        deleteEnvironment: (state, action: PayloadAction<string>) => {
            state.environments = state.environments.filter(env => env._id !== action.payload);
        },
        // Set current environment
        setCurrentEnvironment: (state, action: PayloadAction<Environment | null>) => {
            state.currentEnvironment = action.payload;
        },
        // Set loading state
        setLoading: (state, action: PayloadAction<boolean>) => {
            state.loading = action.payload;
        },
        // Set error
        setError: (state, action: PayloadAction<string>) => {
            state.error = action.payload;
        },
        // Clear all environments
        clearEnvironments: (state) => {
            state.environments = [];
            state.currentEnvironment = null;
            state.error = null;
        },
    },
});

export const {
    setEnvironments,
    addEnvironment,
    updateEnvironment,
    deleteEnvironment,
    setCurrentEnvironment,
    setLoading,
    setError,
    clearEnvironments,
} = environmentSlice.actions;

export default environmentSlice.reducer;