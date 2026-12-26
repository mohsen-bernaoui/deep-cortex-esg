import { Social } from '@/Types/ESG Metrics/Social/Social';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface SocialState {
    socials: Social[];
    currentSocial: Social | null;
    loading: boolean;
    error: string | null;
}
const initialState: SocialState = {
    socials: [],
    currentSocial: null,
    loading: false,
    error: null,
};

const socialSlice = createSlice({
    name: 'social',
    initialState,
    reducers: {
        setSocials: (state, action: PayloadAction<Social[]>) => {
            state.socials = action.payload;
            state.error = null;
        },
        addSocial: (state, action: PayloadAction<Social>) => {
            const exists = state.socials.some(
                social => social.model_path === action.payload.model_path &&
                    social.target_name === action.payload.target_name
            );
            if (!exists) {
                state.socials.push(action.payload);
            }
        },
        updateSocial: (state, action: PayloadAction<Social>) => {
            const index = state.socials.findIndex(
                social => social._id === action.payload._id ||
                    (social.model_path === action.payload.model_path &&
                        social.target_name === action.payload.target_name)
            );
            if (index !== -1) {
                state.socials[index] = action.payload;
            }
        },
        deleteSocial: (state, action: PayloadAction<string>) => {
            state.socials = state.socials.filter(social => social._id !== action.payload);
        },
        setCurrentSocial: (state, action: PayloadAction<Social | null>) => {
            state.currentSocial = action.payload;
        },
        setLoading: (state, action: PayloadAction<boolean>) => {
            state.loading = action.payload;
        },
        setError: (state, action: PayloadAction<string>) => {
            state.error = action.payload;
        },
        clearSocials: (state) => {
            state.socials = [];
            state.currentSocial = null;
            state.error = null;
        },
    },
});

export const {
    setSocials,
    addSocial,
    updateSocial,
    deleteSocial,
    setCurrentSocial,
    setLoading,
    setError,
    clearSocials,
} = socialSlice.actions;

export default socialSlice.reducer;