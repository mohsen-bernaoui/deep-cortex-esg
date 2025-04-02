import { VerificationDocument } from '@/Types/Company/Documents/Verification Document';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface VerificationDocumentState {
    documents: VerificationDocument[];
    loading: boolean;
    error: string | null;
}

const initialState: VerificationDocumentState = {
    documents: [],
    loading: false,
    error: null,
};

const verificationDocumentSlice = createSlice({
    name: 'verificationDocument',
    initialState,
    reducers: {
        setVerificationDocuments(state, action: PayloadAction<VerificationDocument[]>) {
            state.documents = action.payload;
            state.error = null;
        },
        addVerificationDocument(state, action: PayloadAction<VerificationDocument>) {
            state.documents.push(action.payload);
        },
        updateVerificationDocument(state, action: PayloadAction<Partial<VerificationDocument>>) {
            const index = state.documents.findIndex(document => document.ResourceUrl === action.payload.ResourceUrl);
            if (index !== -1) {
                state.documents[index] = { ...state.documents[index], ...action.payload };
            }
        },
        removeVerificationDocument(state, action: PayloadAction<string>) {
            state.documents = state.documents.filter(document => document.ResourceUrl !== action.payload);
        },
        clearVerificationDocuments(state) {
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

export const { setVerificationDocuments, addVerificationDocument, updateVerificationDocument, removeVerificationDocument, setLoading, setError, clearVerificationDocuments } = verificationDocumentSlice.actions;

export default verificationDocumentSlice.reducer;
