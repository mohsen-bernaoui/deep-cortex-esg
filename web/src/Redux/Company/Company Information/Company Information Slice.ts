import { CompanyInformation } from '@/Types/Company/Company Information/Company Information';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface CompanyInformationState {
    companyInformations: CompanyInformation[] | null;
    companyInformation: CompanyInformation | null;
    loading: boolean;
    error: string | null;
}

const initialState: CompanyInformationState = {
    companyInformations: null,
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
        setCompanyInformations(state, action: PayloadAction<CompanyInformation[]>) {
            state.companyInformations = action.payload;
            state.error = null;
        },
        addCompanyInformation(state, action: PayloadAction<CompanyInformation>) {
            if (state.companyInformations) {
                state.companyInformations.push(action.payload);
            } else {
                state.companyInformations = [action.payload];
            }
        },
        updateCompanyInformation(state, action: PayloadAction<Partial<CompanyInformation>>) {
            if (state.companyInformation) {
                state.companyInformation = { ...state.companyInformation, ...action.payload };
            }
            if (state.companyInformations && state.companyInformation) {
                state.companyInformations = state.companyInformations.map(info =>
                    info._id === state.companyInformation?._id ?
                        { ...info, ...action.payload } : info
                );
            }
        },
        removeCompanyInformation(state, action: PayloadAction<string>) {
            if (state.companyInformations) {
                state.companyInformations = state.companyInformations.filter(
                    info => info._id !== action.payload
                );
            }
            if (state.companyInformation?._id === action.payload) {
                state.companyInformation = null;
            }
        },
        clearCompanyInformation(state) {
            state.companyInformation = null;
            state.error = null;
        },
        clearCompanyInformations(state) {
            state.companyInformations = null;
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
    setCompanyInformation,
    setCompanyInformations,
    addCompanyInformation,
    updateCompanyInformation,
    removeCompanyInformation,
    clearCompanyInformation,
    clearCompanyInformations,
    setLoading,
    setError
} = companyInformationSlice.actions;

export default companyInformationSlice.reducer;