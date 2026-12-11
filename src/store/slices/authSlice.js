import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import authService from "@/services/authService";
import getApiError from "@/utils/getApiError";
import tokenStorage from "@/utils/tokenStorage";

const saveSession = (data) => {
  tokenStorage.set({
    accessToken: data.access_token,
    refreshToken: data.refresh_token,
  });
  return data.user;
};

export const login = createAsyncThunk(
  "auth/login",
  async (payload, { rejectWithValue }) => {
    try {
      const res = await authService.login(payload);
      return saveSession(res.data);
    } catch (error) {
      return rejectWithValue(getApiError(error));
    }
  },
);

// Trả về user nếu server trả luôn token, ngược lại trả null (phải đăng nhập lại)
export const register = createAsyncThunk(
  "auth/register",
  async (payload, { rejectWithValue }) => {
    try {
      const res = await authService.register(payload);
      return res.data?.access_token ? saveSession(res.data) : null;
    } catch (error) {
      return rejectWithValue(getApiError(error));
    }
  },
);

// Khôi phục phiên khi mở app
export const initAuth = createAsyncThunk(
  "auth/init",
  async (_, { rejectWithValue }) => {
    if (!tokenStorage.getAccess()) return null;
    try {
      const res = await authService.getCurrentUser();
      return res.data?.user ?? res.data;
    } catch (error) {
      tokenStorage.clear();
      return rejectWithValue(getApiError(error));
    }
  },
);

export const refreshCurrentUser = createAsyncThunk(
  "auth/refreshUser",
  async (_, { rejectWithValue }) => {
    try {
      const res = await authService.getCurrentUser();
      return res.data?.user ?? res.data;
    } catch (error) {
      return rejectWithValue(getApiError(error));
    }
  },
);

export const logout = createAsyncThunk("auth/logout", async () => {
  try {
    await authService.logout();
  } catch {
    // Dù server lỗi vẫn đăng xuất ở phía client
  } finally {
    tokenStorage.clear();
  }
});

export const deleteAccount = createAsyncThunk(
  "auth/deleteAccount",
  async (_, { dispatch, rejectWithValue }) => {
    try {
      await authService.deleteAccount();
    } catch (error) {
      return rejectWithValue(getApiError(error));
    }
    tokenStorage.clear();
    dispatch(clearAuth());
  },
);

export const updateProfile = createAsyncThunk(
  "auth/updateProfile",
  async (payload, { rejectWithValue }) => {
    try {
      const res = await authService.updateProfile(payload);
      return res.data?.user ?? res.data;
    } catch (error) {
      return rejectWithValue(getApiError(error));
    }
  },
);

const initialState = {
  user: null,
  isAuthenticated: false,
  isInitialized: false, // đã kiểm tra xong phiên cũ khi mở app chưa
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser(state, action) {
      state.user = action.payload;
      state.isAuthenticated = !!action.payload;
    },
    clearAuth(state) {
      state.user = null;
      state.isAuthenticated = false;
    },
  },
  extraReducers: (builder) => {
    const setSession = (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = !!action.payload;
    };

    builder
      .addCase(login.fulfilled, setSession)
      .addCase(refreshCurrentUser.fulfilled, (state, action) => {
        if (state.isAuthenticated)
          state.user = { ...state.user, ...action.payload };
      })
      .addCase(register.fulfilled, setSession)
      .addCase(initAuth.fulfilled, (state, action) => {
        setSession(state, action);
        state.isInitialized = true;
      })
      .addCase(initAuth.rejected, (state) => {
        state.user = null;
        state.isAuthenticated = false;
        state.isInitialized = true;
      })
      .addCase(logout.fulfilled, (state) => {
        state.user = null;
        state.isAuthenticated = false;
      })
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.user = { ...state.user, ...action.payload };
      });
  },
});

export const { setUser, clearAuth } = authSlice.actions;
export default authSlice.reducer;
