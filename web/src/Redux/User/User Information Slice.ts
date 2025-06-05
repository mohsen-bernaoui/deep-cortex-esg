import { UserInformation } from '@/Types/User/UserInformation';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UserInformationState {
    userInformations: UserInformation[] | null;
    userInformation: UserInformation | null;
    loading: boolean;
    error: string | null;
}

const initialState: UserInformationState = {
    userInformations: null,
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
        setUserInformations(state, action: PayloadAction<UserInformation[]>) {
            state.userInformations = action.payload;
            state.error = null;
        },
        addUserInformation(state, action: PayloadAction<UserInformation>) {
            if (state.userInformations) {
                state.userInformations.push(action.payload);
            } else {
                state.userInformations = [action.payload];
            }
        },
        updateUserInformation(state, action: PayloadAction<Partial<UserInformation>>) {
            if (state.userInformation) {
                state.userInformation = { ...state.userInformation, ...action.payload };
            }
            if (state.userInformations && state.userInformation) {
                state.userInformations = state.userInformations.map(info =>
                    info._id === state.userInformation?._id ?
                        { ...info, ...action.payload } : info
                );
            }
        },
        removeUserInformation(state, action: PayloadAction<string>) {
            if (state.userInformations) {
                state.userInformations = state.userInformations.filter(
                    info => info._id !== action.payload
                );
            }
            if (state.userInformation?._id === action.payload) {
                state.userInformation = null;
            }
        },
        clearUserInformation(state) {
            state.userInformation = null;
            state.error = null;
        },
        clearUserInformations(state) {
            state.userInformations = null;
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
    setUserInformation,
    setUserInformations,
    addUserInformation,
    updateUserInformation,
    removeUserInformation,
    clearUserInformation,
    clearUserInformations,
    setLoading,
    setError
} = userInformationSlice.actions;

export default userInformationSlice.reducer;