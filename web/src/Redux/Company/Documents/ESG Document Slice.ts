import { ESGDocument } from '@/Types/Company/Documents/ESG Document';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface ESGDocumentState {
    documents: ESGDocument[];
    loading: boolean;
    error: string | null;
}

const initialState: ESGDocumentState = {
    documents: [],
    loading: false,
    error: null,
};

const esgDocumentSlice = createSlice({
    name: 'esgDocument',
    initialState,
    reducers: {
        setESGDocuments(state, action: PayloadAction<ESGDocument[]>) {
            state.documents = action.payload;
            state.error = null;
        },
        addESGDocument(state, action: PayloadAction<ESGDocument>) {
            state.documents.push(action.payload);
        },
        updateESGDocument(state, action: PayloadAction<Partial<ESGDocument>>) {
            const index = state.documents.findIndex(
                (doc) => doc.CompanyId === action.payload.CompanyId
            );
            if (index !== -1) {
                state.documents[index] = { ...state.documents[index], ...action.payload };
            }
        },
        removeESGDocument(state, action: PayloadAction<string>) {
            state.documents = state.documents.filter(doc => doc.CompanyId !== action.payload);
        },
        clearESGDocuments(state) {
            state.documents = [];
            state.loading = false;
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

export const { setESGDocuments, addESGDocument, updateESGDocument, removeESGDocument, clearESGDocuments, setLoading, setError } = esgDocumentSlice.actions;

export default esgDocumentSlice.reducer;
