import { Company } from '@/Types/Company/Company';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface CompanyState {
    companies: Company[];
    company: Company | null;
    loading: boolean;
    error: string | null;
}

const initialState: CompanyState = {
    companies: [],
    company: null,
    loading: false,
    error: null,
};

const companySlice = createSlice({
    name: 'company',
    initialState,
    reducers: {
        setCompanies(state, action: PayloadAction<Company[]>) {
            state.companies = action.payload;
            state.error = null;
        },
        addCompany(state, action: PayloadAction<Company>) {
            state.companies.push(action.payload);
        },
        updateCompany(state, action: PayloadAction<Partial<Company>>) {
            if (!action.payload._id) return;

            // Update in companies array
            const companyIndex = state.companies.findIndex(c => c._id === action.payload._id);
            if (companyIndex !== -1) {
                state.companies[companyIndex] = {
                    ...state.companies[companyIndex],
                    ...action.payload
                };
            }

            // Update current company if it's the one being modified
            if (state.company?._id === action.payload._id) {
                state.company = { ...state.company, ...action.payload };
            }
        },
        setCompany(state, action: PayloadAction<Company | null>) {
            state.company = action.payload;
        },
        removeCompany(state, action: PayloadAction<string>) {
            state.companies = state.companies.filter(c => c._id !== action.payload);
            if (state.company?._id === action.payload) {
                state.company = null;
            }
        },
        clearCompanies(state) {
            state.companies = [];
            state.company = null;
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

export const {
    setCompanies,
    addCompany,
    updateCompany,
    setCompany,
    removeCompany,
    clearCompanies,
    setLoading,
    setError
} = companySlice.actions;

export default companySlice.reducer;