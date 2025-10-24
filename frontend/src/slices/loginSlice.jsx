import { createSlice } from "@reduxjs/toolkit";
import {
    setIsLoggedLocalStorage,
    getIsLoggedLocalStorage,
    getRoleLocalStorage,
} from "../storage/setLocalStorage";

const loginSlice = createSlice({
    name: "login",
    initialState: {
        isLogged: getIsLoggedLocalStorage(),
        role: getRoleLocalStorage(),
    },
    reducers: {
        setIsLogged: (state, action) => {
            setIsLoggedLocalStorage(action.payload);
            state.isLogged = action.payload;
        },
        updateLoginSatus: (state) => {
            state.isLogged = getIsLoggedLocalStorage();
            state.role = getRoleLocalStorage();
        },
    },
});

export const { setIsLogged , updateLoginSatus} = loginSlice.actions;

export default loginSlice.reducer;
