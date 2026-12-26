import { Owner } from '@/Types/Company/Roles/Owner';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface OwnerState {
    owners: Owner[];
    owner: Owner | null;
    loading: boolean;
    error: string | null;
}

const initialState: OwnerState = {
    owners: [],
    owner: null,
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
            if (!action.payload._id) return;

            // Update in owners array
            const ownerIndex = state.owners.findIndex(o => o._id === action.payload._id);
            if (ownerIndex !== -1) {
                state.owners[ownerIndex] = {
                    ...state.owners[ownerIndex],
                    ...action.payload
                };
            }

            // Update current owner if it's the one being modified
            if (state.owner?._id === action.payload._id) {
                state.owner = { ...state.owner, ...action.payload };
            }
        },
        removeOwner(state, action: PayloadAction<string>) {
            state.owners = state.owners.filter(o => o._id !== action.payload);
            if (state.owner?._id === action.payload) {
                state.owner = null;
            }
        },
        setOwner(state, action: PayloadAction<Owner | null>) {
            state.owner = action.payload;
        },
        setLoading(state, action: PayloadAction<boolean>) {
            state.loading = action.payload;
        },
        clearOwners(state) {
            state.owners = [];
            state.owner = null;
            state.error = null;
        },
        setError(state, action: PayloadAction<string>) {
            state.error = action.payload;
        },
    },
});

export const {
    setOwners,
    addOwner,
    updateOwner,
    removeOwner,
    setOwner,
    setLoading,
    setError,
    clearOwners
} = ownerSlice.actions;

export default ownerSlice.reducer;