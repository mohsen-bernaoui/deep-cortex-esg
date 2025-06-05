import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Superadmin, Permission } from "@/Types/User/SuperAdmin";

interface SuperadminState {
    list: Superadmin[];
    current: Superadmin | null;
    isLoading: boolean;
    error: string | null;
    editingPermissions: {
        entity: keyof Omit<Superadmin, "UserId" | "_id" | "createdAt" | "updatedAt"> | null;
        draft: Partial<Permission> | null;
    };
}

const initialState: SuperadminState = {
    list: [],
    current: null,
    isLoading: false,
    error: null,
    editingPermissions: {
        entity: null,
        draft: null,
    },
};

const superadminSlice = createSlice({
    name: "superadmin",
    initialState,
    reducers: {
        // Loading state
        startLoading(state) {
            state.isLoading = true;
            state.error = null;
        },

        // CRUD operations
        setSuperadmins(state, action: PayloadAction<Superadmin[]>) {
            state.list = action.payload;
            state.isLoading = false;
        },
        setCurrentSuperadmin(state, action: PayloadAction<Superadmin | null>) {
            state.current = action.payload;
            state.isLoading = false;
        },
        addSuperadmin(state, action: PayloadAction<Superadmin>) {
            state.list.push(action.payload);
            state.isLoading = false;
        },
        updateSuperadmin(state, action: PayloadAction<Superadmin>) {
            state.list = state.list.map(sa =>
                sa._id === action.payload._id ? action.payload : sa
            );
            if (state.current?._id === action.payload._id) {
                state.current = action.payload;
            }
            state.isLoading = false;
        },
        removeSuperadmin(state, action: PayloadAction<string>) {
            state.list = state.list.filter(sa => sa._id !== action.payload);
            if (state.current?._id === action.payload) {
                state.current = null;
            }
            state.isLoading = false;
        },

        // Error handling
        actionFailed(state, action: PayloadAction<string>) {
            state.error = action.payload;
            state.isLoading = false;
        },

        // Permission management
        startPermissionEdit(
            state,
            action: PayloadAction<keyof Omit<Superadmin, "UserId" | "_id" | "createdAt" | "updatedAt">>
        ) {
            const entity = action.payload;
            state.editingPermissions = {
                entity,
                draft: state.current ? { ...state.current[entity] } : null
            };
        },
        updatePermissionDraft(
            state,
            action: PayloadAction<{ field: keyof Permission; value: boolean }>
        ) {
            if (state.editingPermissions.draft) {
                state.editingPermissions.draft[action.payload.field] = action.payload.value;
            }
        },
        savePermissions(state) {
            if (state.current && state.editingPermissions.entity && state.editingPermissions.draft) {
                const entity = state.editingPermissions.entity;
                state.current[entity] = {
                    ...state.current[entity],
                    ...state.editingPermissions.draft,
                };
            }
            state.editingPermissions = { entity: null, draft: null };
        },
        cancelPermissionEdit(state) {
            state.editingPermissions = { entity: null, draft: null };
        },

        // Reset state
        resetSuperadminState: () => initialState,
    },
});

export const {
    startLoading,
    setSuperadmins,
    setCurrentSuperadmin,
    addSuperadmin,
    updateSuperadmin,
    removeSuperadmin,
    actionFailed,
    startPermissionEdit,
    updatePermissionDraft,
    savePermissions,
    cancelPermissionEdit,
    resetSuperadminState,
} = superadminSlice.actions;

export default superadminSlice.reducer;