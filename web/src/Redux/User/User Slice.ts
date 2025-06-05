import { User } from '@/Types/User/User';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UserState {
    users: User[] | null;
    user: User | null;
    loading: boolean;
    error: string | null;
}

const initialState: UserState = {
    users: null,
    user: null,
    loading: false,
    error: null,
};

const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        setUser(state, action: PayloadAction<User>) {
            state.user = action.payload;
            state.error = null;
        },
        setUsers(state, action: PayloadAction<User[]>) {
            state.users = action.payload;
            state.error = null;
        },
        addUser(state, action: PayloadAction<User>) {
            if (state.users) {
                state.users.push(action.payload);
            } else {
                state.users = [action.payload];
            }
        },
        updateUser(state, action: PayloadAction<Partial<User>>) {
            if (state.user) {
                state.user = { ...state.user, ...action.payload };
            }
            if (state.users && state.user) {
                state.users = state.users.map(user =>
                    user._id === state.user?._id ?
                        { ...user, ...action.payload } : user
                );
            }
        },
        removeUser(state, action: PayloadAction<string>) {
            if (state.users) {
                state.users = state.users.filter(
                    user => user._id !== action.payload
                );
            }
            if (state.user?._id === action.payload) {
                state.user = null;
            }
        },
        clearUser(state) {
            state.user = null;
            state.error = null;
        },
        clearUsers(state) {
            state.users = null;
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
    setUser,
    setUsers,
    addUser,
    updateUser,
    removeUser,
    clearUser,
    clearUsers,
    setLoading,
    setError
} = userSlice.actions;

export default userSlice.reducer;