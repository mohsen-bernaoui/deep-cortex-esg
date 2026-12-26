import { JoinRequest } from '@/Types/Company/Company Request/Join Request';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface JoinRequestState {
    joinRequests: JoinRequest[];
    loading: boolean;
    error: string | null;
}

const initialState: JoinRequestState = {
    joinRequests: [],
    loading: false,
    error: null,
};

const joinRequestSlice = createSlice({
    name: 'joinRequest',
    initialState,
    reducers: {
        setJoinRequests(state, action: PayloadAction<JoinRequest[]>) {
            state.joinRequests = action.payload;
            state.error = null;
        },
        addJoinRequest(state, action: PayloadAction<JoinRequest>) {
            state.joinRequests.push(action.payload);
        },
        updateJoinRequest(state, action: PayloadAction<Partial<JoinRequest>>) {
            const index = state.joinRequests.findIndex(request => request._id === action.payload._id);
            if (index !== -1) {
                state.joinRequests[index] = { ...state.joinRequests[index], ...action.payload };
            }
        },
        clearJoinRequests(state) {
            state.joinRequests = [];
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

export const { setJoinRequests, addJoinRequest, updateJoinRequest, clearJoinRequests, setLoading, setError } = joinRequestSlice.actions;

export default joinRequestSlice.reducer;
