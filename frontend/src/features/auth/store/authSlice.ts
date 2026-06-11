import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface AuthUser {
  _id: string;
  username: string;
  email: string;
  phone: string;
  country?: string;
}

interface AuthState {
  user: AuthUser | null;
  userLoading: boolean;
  error: string[];
}

const initialState: AuthState = {
  user: null,
  userLoading: true,
  error: [],
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<AuthUser | null>) => {
      state.user = action.payload;
    },
    setUserLoading: (state, action: PayloadAction<boolean>) => {
      state.userLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string[]>) => {
      state.error = action.payload;
    },
  },
});

export const { setUser, setUserLoading, setError } = authSlice.actions;
export default authSlice.reducer;
