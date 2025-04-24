import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

interface Permission {
    id: string
    name: string
    description: string
    category: string
}

interface UserPermission {
    userId: string
    permissions: string[]
}

interface PermissionsState {
    permissions: Permission[]
    userPermissions: UserPermission[]
    isLoading: boolean
    error: string | null
}

const initialState: PermissionsState = {
    permissions: [],
    userPermissions: [],
    isLoading: false,
    error: null,
}

const permissionsSlice = createSlice({
    name: "permissions",
    initialState,
    reducers: {
        setPermissions(state, action: PayloadAction<Permission[]>) {
            state.permissions = action.payload
            state.error = null
        },
        setUserPermissions(state, action: PayloadAction<UserPermission[]>) {
            state.userPermissions = action.payload
            state.error = null
        },
        updateUserPermission(state, action: PayloadAction<{ userId: string; permissionId: string; granted: boolean }>) {
            const { userId, permissionId, granted } = action.payload
            const userPermIndex = state.userPermissions.findIndex((up) => up.userId === userId)

            if (userPermIndex === -1) {
                // User doesn't have any permissions yet, create new entry
                if (granted) {
                    state.userPermissions.push({
                        userId,
                        permissions: [permissionId],
                    })
                }
            } else {
                // User already has permissions
                const userPerm = state.userPermissions[userPermIndex]
                if (granted) {
                    // Add permission if not already present
                    if (!userPerm.permissions.includes(permissionId)) {
                        userPerm.permissions.push(permissionId)
                    }
                } else {
                    // Remove permission
                    userPerm.permissions = userPerm.permissions.filter((p) => p !== permissionId)
                }
            }
        },
        setLoading(state, action: PayloadAction<boolean>) {
            state.isLoading = action.payload
        },
        setError(state, action: PayloadAction<string>) {
            state.error = action.payload
            state.isLoading = false
        },
    },
})

export const { setPermissions, setUserPermissions, updateUserPermission, setLoading, setError } =
    permissionsSlice.actions

export default permissionsSlice.reducer

