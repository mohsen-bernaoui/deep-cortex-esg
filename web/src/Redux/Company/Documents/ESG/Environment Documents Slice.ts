import { EnvironmentDocuments } from '@/Types/Company/Documents/E S G/Environment Documents';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface EnvironmentDocumentsState {
    documents: EnvironmentDocuments[];
    loading: boolean;
    error: string | null;
}

const initialState: EnvironmentDocumentsState = {
    documents: [],
    loading: false,
    error: null,
};

const environmentDocumentsSlice = createSlice({
    name: 'environmentDocuments',
    initialState,
    reducers: {
        setEnvironmentDocuments(state, action: PayloadAction<EnvironmentDocuments[]>) {
            state.documents = action.payload;
            state.error = null;
        },
        addEnvironmentDocuments(state, action: PayloadAction<EnvironmentDocuments>) {
            state.documents.push(action.payload);
        },
        updateEnvironmentDocuments(state, action: PayloadAction<Partial<EnvironmentDocuments>>) {
            const index = state.documents.findIndex(
                (doc) => doc.CompanyId === action.payload.CompanyId
            );
            if (index !== -1) {
                state.documents[index] = { ...state.documents[index], ...action.payload };
            }
        },
        removeEnvironmentDocuments(state, action: PayloadAction<string>) {
            state.documents = state.documents.filter(doc => doc.CompanyId !== action.payload);
        },
        clearEnvironmentDocuments(state) {
            state.documents = [];
            state.error = null;
        },
        setLoading(state, action: PayloadAction<boolean>) {
            state.loading = action.payload;
        },
        setError(state, action: PayloadAction<string>) {
            state.error = action.payload;
        },
    },
});

export const { setEnvironmentDocuments, addEnvironmentDocuments, updateEnvironmentDocuments, removeEnvironmentDocuments, clearEnvironmentDocuments, setLoading, setError } = environmentDocumentsSlice.actions;

export default environmentDocumentsSlice.reducer;
