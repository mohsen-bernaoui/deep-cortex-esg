import { SocialDocuments } from '@/Types/Company/Documents/E S G/Social Documents';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface SocialDocumentsState {
    documents: SocialDocuments[];
    loading: boolean;
    error: string | null;
}

const initialState: SocialDocumentsState = {
    documents: [],
    loading: false,
    error: null,
};

const socialDocumentsSlice = createSlice({
    name: 'socialDocuments',
    initialState,
    reducers: {
        setSocialDocuments(state, action: PayloadAction<SocialDocuments[]>) {
            state.documents = action.payload;
            state.error = null;
        },
        addSocialDocuments(state, action: PayloadAction<SocialDocuments>) {
            state.documents.push(action.payload);
        },
        updateSocialDocuments(state, action: PayloadAction<Partial<SocialDocuments>>) {
            const index = state.documents.findIndex(
                (doc) => doc.CompanyId === action.payload.CompanyId
            );
            if (index !== -1) {
                state.documents[index] = { ...state.documents[index], ...action.payload };
            }
        },
        removeSocialDocuments(state, action: PayloadAction<string>) {
            state.documents = state.documents.filter(doc => doc.CompanyId !== action.payload);
        },
        clearSocialDocuments(state) {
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

export const { setSocialDocuments, addSocialDocuments, updateSocialDocuments, removeSocialDocuments, clearSocialDocuments, setLoading, setError } = socialDocumentsSlice.actions;

export default socialDocumentsSlice.reducer;
