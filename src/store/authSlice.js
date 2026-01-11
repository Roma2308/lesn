import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
    name: "auth",
    initialState: {
        isAuth: false,
        userName: "",
        email: "",
        loginn: "",
    },
    reducers: {
        login: (state, action) => {
            state.isAuth = true;
            state.userName = action.payload.userName;
            state.email = action.payload.email;
            state.loginn = action.payload.loginn;
        },
        logout: (state) => {
            state.isAuth = false;
            state.userName = "";
            state.email = "";
            state.loginn = "";
        }
    }
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;
