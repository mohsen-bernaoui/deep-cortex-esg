import { GovernanceDocuments } from '@/Types/Company/Documents/E S G/Governance Documents';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface GovernanceDocumentsState {
    documents: GovernanceDocuments[];
    loading: boolean;
    error: string | null;
}

const initialState: GovernanceDocumentsState = {
    documents: [],
    loading: false,
    error: null,
};

const governanceDocumentsSlice = createSlice({
    name: 'governanceDocuments',
    initialState,
    reducers: {
        setGovernanceDocuments(state, action: PayloadAction<GovernanceDocuments[]>) {
            state.documents = action.payload;
            state.error = null;
        },
        addGovernanceDocuments(state, action: PayloadAction<GovernanceDocuments>) {
            state.documents.push(action.payload);
        },
        updateGovernanceDocuments(state, action: PayloadAction<Partial<GovernanceDocuments>>) {
            const index = state.documents.findIndex(
                (doc) => doc.CompanyId === action.payload.CompanyId
            );
            if (index !== -1) {
                state.documents[index] = { ...state.documents[index], ...action.payload };
            }
        },
        removeGovernanceDocuments(state, action: PayloadAction<string>) {
            state.documents = state.documents.filter(doc => doc.CompanyId !== action.payload);
        },
        clearGovernanceDocuments(state) {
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

export const { setGovernanceDocuments, addGovernanceDocuments, updateGovernanceDocuments, removeGovernanceDocuments, clearGovernanceDocuments, setLoading, setError } = governanceDocumentsSlice.actions;

export default governanceDocumentsSlice.reducer;
