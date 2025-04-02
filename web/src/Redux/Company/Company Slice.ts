import { Company } from '@/Types/Company/Company';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface CompanyState {
    company: Company[];
    loading: boolean;
    error: string | null;
}

const initialState: CompanyState = {
    company: [],
    loading: false,
    error: null,
};

const companySlice = createSlice({
    name: 'company',
    initialState,
    reducers: {
        setCompanies(state, action: PayloadAction<Company[]>) {
            state.company = action.payload;
            state.error = null;
        },
        addCompany(state, action: PayloadAction<Company>) {
            state.company.push(action.payload);
        },
        updateCompany(state, action: PayloadAction<Partial<Company>>) {
            const index = state.company.findIndex(company => company._id === action.payload._id);
            if (index !== -1) {
                state.company[index] = { ...state.company[index], ...action.payload };
            }
        },
        clearCompanies(state) {
            state.company = [];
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

export const { setCompanies, addCompany, updateCompany, clearCompanies, setLoading, setError } = companySlice.actions;

export default companySlice.reducer;
