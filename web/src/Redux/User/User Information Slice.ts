import { UserInformation } from '@/Types/User/UserInformation';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';



interface UserInformationState {
    userInformation: UserInformation | null;
    loading: boolean;
    error: string | null;
}

const initialState: UserInformationState = {
    userInformation: null,
    loading: false,
    error: null,
};

const userInformationSlice = createSlice({
    name: 'userInformation',
    initialState,
    reducers: {
        setUserInformation(state, action: PayloadAction<UserInformation>) {
            state.userInformation = action.payload;
            state.error = null;
        },
        updateUserInformation(state, action: PayloadAction<Partial<UserInformation>>) {
            if (state.userInformation) {
                state.userInformation = { ...state.userInformation, ...action.payload };
            }
        },
        clearUserInformation(state) {
            state.userInformation = null;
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

export const { setUserInformation, updateUserInformation, clearUserInformation, setLoading, setError } = userInformationSlice.actions;

export default userInformationSlice.reducer;
