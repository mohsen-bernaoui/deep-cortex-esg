import { CompanyInformation } from '@/Types/Company/Company Information/Company Information';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface CompanyInformationState {
    companyInformation: CompanyInformation | null;
    loading: boolean;
    error: string | null;
}

const initialState: CompanyInformationState = {
    companyInformation: null,
    loading: false,
    error: null,
};

const companyInformationSlice = createSlice({
    name: 'companyInformation',
    initialState,
    reducers: {
        setCompanyInformation(state, action: PayloadAction<CompanyInformation>) {
            state.companyInformation = action.payload;
            state.error = null;
        },
        updateCompanyInformation(state, action: PayloadAction<Partial<CompanyInformation>>) {
            if (state.companyInformation) {
                state.companyInformation = { ...state.companyInformation, ...action.payload };
            }
        },
        clearCompanyInformation(state) {
            state.companyInformation = null;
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

export const { setCompanyInformation, updateCompanyInformation, clearCompanyInformation, setLoading, setError } = companyInformationSlice.actions;

export default companyInformationSlice.reducer;
