import { PromotionRequest } from '@/Types/Company/Company Request/Promotion Request';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface PromotionRequestState {
    promotionRequests: PromotionRequest[];
    loading: boolean;
    error: string | null;
}

const initialState: PromotionRequestState = {
    promotionRequests: [],
    loading: false,
    error: null,
};

const promotionRequestSlice = createSlice({
    name: 'promotionRequest',
    initialState,
    reducers: {
        setPromotionRequests(state, action: PayloadAction<PromotionRequest[]>) {
            state.promotionRequests = action.payload;
            state.error = null;
        },
        addPromotionRequest(state, action: PayloadAction<PromotionRequest>) {
            state.promotionRequests.push(action.payload);
        },
        updatePromotionRequest(state, action: PayloadAction<Partial<PromotionRequest>>) {
            const index = state.promotionRequests.findIndex(request => request._id === action.payload._id);
            if (index !== -1) {
                state.promotionRequests[index] = { ...state.promotionRequests[index], ...action.payload };
            }
        },
        clearPromotionRequests(state) {
            state.promotionRequests = [];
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

export const { setPromotionRequests, addPromotionRequest, updatePromotionRequest, clearPromotionRequests, setLoading, setError } = promotionRequestSlice.actions;

export default promotionRequestSlice.reducer;
