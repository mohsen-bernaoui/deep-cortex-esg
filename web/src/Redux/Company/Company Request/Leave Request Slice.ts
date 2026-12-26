import { LeaveRequest } from '@/Types/Company/Company Request/Leave Request';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface LeaveRequestState {
    leaveRequests: LeaveRequest[];
    loading: boolean;
    error: string | null;
}

const initialState: LeaveRequestState = {
    leaveRequests: [],
    loading: false,
    error: null,
};

const leaveRequestSlice = createSlice({
    name: 'leaveRequest',
    initialState,
    reducers: {
        setLeaveRequests(state, action: PayloadAction<LeaveRequest[]>) {
            state.leaveRequests = action.payload;
            state.error = null;
        },
        addLeaveRequest(state, action: PayloadAction<LeaveRequest>) {
            state.leaveRequests.push(action.payload);
        },
        updateLeaveRequest(state, action: PayloadAction<Partial<LeaveRequest>>) {
            const index = state.leaveRequests.findIndex(request => request._id === action.payload._id);
            if (index !== -1) {
                state.leaveRequests[index] = { ...state.leaveRequests[index], ...action.payload };
            }
        },
        clearLeaveRequests(state) {
            state.leaveRequests = [];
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

export const { setLeaveRequests, addLeaveRequest, updateLeaveRequest, clearLeaveRequests, setLoading, setError } = leaveRequestSlice.actions;

export default leaveRequestSlice.reducer;
