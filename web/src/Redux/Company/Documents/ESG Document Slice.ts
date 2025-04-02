import { ESGDocument } from '@/Types/Company/Documents/ESG Document';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface FiltersState {
    category: string | null;
    subCategory: string | null;
    status: string | null;
    quarter: string | null;
    year: number | null;
    searchTerm: string;
}

interface ESGDocumentState {
    documents: ESGDocument[];
    loading: boolean;
    error: string | null;
    filters: FiltersState;
    selectedDocument: ESGDocument | null;
}

const initialState: ESGDocumentState = {
    documents: [],
    loading: false,
    error: null,
    filters: {
        category: null,
        subCategory: null,
        status: null,
        quarter: null,
        year: null,
        searchTerm: "",
    },
    selectedDocument: null,
};

const esgDocumentSlice = createSlice({
    name: 'esgDocuments',
    initialState,
    reducers: {
        setESGDocuments: (state, action: PayloadAction<ESGDocument[]>) => {
            state.documents = action.payload;
            state.error = null;
        },
        setDocuments: (state, action: PayloadAction<ESGDocument[]>) => {
            state.documents = action.payload;
        },
        setLoading: (state, action: PayloadAction<boolean>) => {
            state.loading = action.payload;
        },
        setError: (state, action: PayloadAction<string | null>) => {
            state.error = action.payload;
        },
        setCategoryFilter: (state, action: PayloadAction<string | null>) => {
            state.filters.category = action.payload;
            // Reset dependent filters
            state.filters.subCategory = null;
        },
        setSubCategoryFilter: (state, action: PayloadAction<string | null>) => {
            state.filters.subCategory = action.payload;
        },
        setStatusFilter: (state, action: PayloadAction<string | null>) => {
            state.filters.status = action.payload;
        },
        setQuarterFilter: (state, action: PayloadAction<string | null>) => {
            state.filters.quarter = action.payload;
        },
        setYearFilter: (state, action: PayloadAction<number | null>) => {
            state.filters.year = action.payload;
        },
        setSearchTerm: (state, action: PayloadAction<string>) => {
            state.filters.searchTerm = action.payload;
        },
        resetFilters: (state) => {
            state.filters = initialState.filters;
        },
        setSelectedDocument: (state, action: PayloadAction<ESGDocument | null>) => {
            state.selectedDocument = action.payload;
        },
        addDocument: (state, action: PayloadAction<ESGDocument>) => {
            state.documents.unshift(action.payload);
        },
        updateDocument: (state, action: PayloadAction<ESGDocument>) => {
            const index = state.documents.findIndex(doc => doc._id === action.payload._id);
            if (index !== -1) {
                state.documents[index] = action.payload;

                // Update selected document if it's the one being edited
                if (state.selectedDocument?._id === action.payload._id) {
                    state.selectedDocument = action.payload;
                }
            }
        },
        removeDocument: (state, action: PayloadAction<string>) => {
            state.documents = state.documents.filter(doc => doc._id !== action.payload);


            // Clear selected document if it's the one being removed
            if (state.selectedDocument?._id === action.payload) {
                state.selectedDocument = null;
            }
        },
        // New action to apply multiple filters at once
        applyFilters: (state, action: PayloadAction<Partial<FiltersState>>) => {
            state.filters = {
                ...state.filters,
                ...action.payload
            };
        },
        clearESGDocuments: (state) => {
            state.documents = [];
            state.loading = false;
            state.error = null;
            state.filters = initialState.filters;
            state.selectedDocument = null;
        }
    },
});



export const {
    setESGDocuments,
    setDocuments,
    setLoading,
    setError,
    setCategoryFilter,
    setSubCategoryFilter,
    setStatusFilter,
    setQuarterFilter,
    setYearFilter,
    setSearchTerm,
    resetFilters,
    setSelectedDocument,
    addDocument,
    updateDocument,
    removeDocument,
    applyFilters,
    clearESGDocuments,
} = esgDocumentSlice.actions;

export default esgDocumentSlice.reducer;