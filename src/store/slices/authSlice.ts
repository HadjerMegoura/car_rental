// src/store/slices/authSlice.ts
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import apiClient from "../../api/client.api";
import { getErrorMessage } from "../../api/getErrorMessage";
import type { RootState } from "../store";
import type { User } from "../../types/User";

interface LoginCredentials {
  email: string;
  password: string;
}

interface AuthState {
  user: User | null;
  status: "unknown" | "authenticated" | "unauthenticated"; // "unknown" until the first check finishes
  loading: boolean; // true while a login is in progress
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  status: "unknown",
  loading: false,
  error: null,
};

// 1. Ask the backend "who am I?" (used when the app starts)
export const fetchCurrentUser = createAsyncThunk<
  User,
  void,
  { rejectValue: string }
>("auth/fetchCurrentUser", async (_, { rejectWithValue }) => {
  try {
    const res = await apiClient.get<User>("/user/me");
    return res.data;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error, "Not authenticated"));
  }
});

// 2. Log in (the backend sets the cookies), then load the user
export const login = createAsyncThunk<
  User,
  LoginCredentials,
  { rejectValue: string }
>("auth/login", async (credentials, { rejectWithValue }) => {
  try {
    console.log("Logging in with credentials:", credentials);
    await apiClient.post("/auth/loginCookies", credentials);
    const res = await apiClient.get<User>("/user/me");
    return res.data;
  } catch (error) {
    return rejectWithValue(
      getErrorMessage(error, "Invalid email or password."),
    );
  }
});

// 3. Log out (the backend clears the cookies)
export const logout = createAsyncThunk<void, void, { rejectValue: string }>(
  "auth/logout",
  async (_, { rejectWithValue }) => {
    try {
      await apiClient.post("/auth/logout");
    } catch (error) {
      // 401 means the session was already gone, which counts as logged out
      if (!axios.isAxiosError(error) || error.response?.status !== 401) {
        return rejectWithValue(getErrorMessage(error, "Failed to log out."));
      }
    }
  },
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearAuthError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCurrentUser.fulfilled, (state, action) => {
        state.user = action.payload;
        state.status = "authenticated";
      })
      .addCase(fetchCurrentUser.rejected, (state) => {
        state.user = null;
        state.status = "unauthenticated";
      })
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.user = action.payload;
        state.status = "authenticated";
        state.loading = false;
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Login failed";
      })
      .addCase(logout.fulfilled, (state) => {
        state.user = null;
        state.status = "unauthenticated";
      });
  },
});

export const { clearAuthError } = authSlice.actions;

export const selectUser = (state: RootState) => state.auth.user;
export const selectAuthStatus = (state: RootState) => state.auth.status;
export const selectIsAuthenticated = (state: RootState) =>
  state.auth.status === "authenticated";

export default authSlice.reducer;
