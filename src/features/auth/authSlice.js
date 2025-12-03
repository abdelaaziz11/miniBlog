import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isAuth: false,
  email: null,
  userRole: "guest", // ou "editor" / "admin" pour les défis
};
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action) => {
      (state.isAuth = true),
        (state.email = action.payload.email),
        (state.userRole = action.payload.role)
    },
    logout: (state) => {
      state.value = state.isAuth = false
      state.email = null
      state.userRole = "guest"
    },
    userRole: (state, action) => {
      state.userRole = action.payload
    }
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;
