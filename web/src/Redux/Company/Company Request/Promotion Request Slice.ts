import { PromotionRequest } from '@/Types/Company/Company Request/Promotion Request';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface PromotionRequestState {
    promotionRequests: PromotionRequest[];
    promotionRequest: PromotionRequest | null;
    loading: boolean;
    error: string | null;
}

const initialState: PromotionRequestState = {
    promotionRequests: [],
    promotionRequest: null,
    loading: false,
    error: null,
};

const promotionRequestSlice = createSlice({
    name: 'promotionRequest',
    initialState,
    reducers: {
        // Set multiple promotion requests
        setPromotionRequests: (state, action: PayloadAction<PromotionRequest[]>) => {
            state.promotionRequests = action.payload;
            state.error = null;
            state.loading = false;
        },

        // Set a single promotion request
        setPromotionRequest: (state, action: PayloadAction<PromotionRequest | null>) => {
            state.promotionRequest = action.payload;
            state.error = null;
            state.loading = false;
        },

        // Add a new promotion request
        addPromotionRequest: (state, action: PayloadAction<PromotionRequest>) => {
            state.promotionRequests.unshift(action.payload); // Add to beginning of array
            state.error = null;
        },

        // Update an existing promotion request
        updatePromotionRequest: (state, action: PayloadAction<Partial<PromotionRequest> & { _id: string }>) => {
            const index = state.promotionRequests.findIndex(
                request => request._id === action.payload._id
            );

            if (index !== -1) {
                state.promotionRequests[index] = {
                    ...state.promotionRequests[index],
                    ...action.payload,
                    updatedAt: new Date()
                };
            }

            // Also update if it's the current selected request
            if (state.promotionRequest?._id === action.payload._id) {
                state.promotionRequest = {
                    ...state.promotionRequest,
                    ...action.payload
                };
            }
        },

        // Remove a promotion request
        removePromotionRequest: (state, action: PayloadAction<string>) => {
            state.promotionRequests = state.promotionRequests.filter(
                request => request._id !== action.payload
            );

            if (state.promotionRequest?._id === action.payload) {
                state.promotionRequest = null;
            }
        },

        // Clear all promotion requests
        clearPromotionRequests: (state) => {
            state.promotionRequests = [];
            state.promotionRequest = null;
            state.error = null;
        },

        // Set loading state
        setLoading: (state, action: PayloadAction<boolean>) => {
            state.loading = action.payload;
            if (action.payload) state.error = null; // Clear error when loading starts
        },

        // Set error message
        setError: (state, action: PayloadAction<string>) => {
            state.error = action.payload;
            state.loading = false;
        },

        // Approve a promotion request
        approvePromotionRequest: (state, action: PayloadAction<string>) => {
            const request = state.promotionRequests.find(r => r._id === action.payload);
            if (request) {
                request.Status = 'approved';
                request.updatedAt = new Date();
            }
        },

        // Reject a promotion request
        rejectPromotionRequest: (state, action: PayloadAction<{ id: string; reason?: string }>) => {
            const request = state.promotionRequests.find(r => r._id === action.payload.id);
            if (request) {
                request.Status = 'rejected';
                request.updatedAt = new Date();
            }
        },
    },
});

export const {
    setPromotionRequests,
    setPromotionRequest,
    addPromotionRequest,
    updatePromotionRequest,
    removePromotionRequest,
    clearPromotionRequests,
    setLoading,
    setError,
    approvePromotionRequest,
    rejectPromotionRequest
} = promotionRequestSlice.actions;

export default promotionRequestSlice.reducer;