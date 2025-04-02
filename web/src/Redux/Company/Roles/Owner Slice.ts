import { Owner } from '@/Types/Company/Roles/Owner';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface OwnerState {
    owners: Owner[];
    loading: boolean;
    error: string | null;
}

const initialState: OwnerState = {
    owners: [],
    loading: false,
    error: null,
};

const ownerSlice = createSlice({
    name: 'owner',
    initialState,
    reducers: {
        setOwners(state, action: PayloadAction<Owner[]>) {
            state.owners = action.payload;
            state.error = null;
        },
        addOwner(state, action: PayloadAction<Owner>) {
            state.owners.push(action.payload);
        },
        updateOwner(state, action: PayloadAction<Partial<Owner>>) {
            const index = state.owners.findIndex(owner => owner._id === action.payload._id);
            if (index !== -1) {
                state.owners[index] = { ...state.owners[index], ...action.payload };
            }
        },
        removeOwner(state, action: PayloadAction<string>) {
            state.owners = state.owners.filter(owner => owner._id !== action.payload);
        },
        setLoading(state, action: PayloadAction<boolean>) {
            state.loading = action.payload;
        },
        clearOwner(state) {
            state.owners = [];
            state.error = null;
        },
        setError(state, action: PayloadAction<string>) {
            state.error = action.payload;
        },
    },
});

export const { setOwners, addOwner, updateOwner, removeOwner, setLoading, setError, clearOwner } = ownerSlice.actions;

export default ownerSlice.reducer;
