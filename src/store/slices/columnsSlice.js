import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import authService from "@/services/authService";
import { clearAuth, logout } from "@/store/slices/authSlice";
import getApiError from "@/utils/getApiError";
import normalizeColumns from "@/utils/normalizeColumns";

export const fetchColumns = createAsyncThunk(
  "columns/fetch",
  async (_, { rejectWithValue }) => {
    try {
      return normalizeColumns(await authService.getColumns()) ?? [];
    } catch (error) {
      return rejectWithValue(getApiError(error));
    }
  },
);

export const saveColumns = createAsyncThunk(
  "columns/save",
  async (next, { getState, dispatch, rejectWithValue }) => {
    const prev = getState().columns.items;
    dispatch(setColumns(next));

    try {
      const body = await authService.saveColumns(next);
      const confirmed = normalizeColumns(body);
      if (confirmed) dispatch(setColumns(confirmed));
      return confirmed ?? next;
    } catch (error) {
      dispatch(setColumns(prev));
      return rejectWithValue(getApiError(error));
    }
  },
  {
    condition: (_, { getState }) => !getState().columns.saving,
  },
);

const initialState = {
  items: [],
  loaded: false,
  saving: false,
};

const columnsSlice = createSlice({
  name: "columns",
  initialState,
  reducers: {
    setColumns(state, action) {
      state.items = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchColumns.fulfilled, (state, action) => {
        state.items = action.payload;
        state.loaded = true;
      })
      .addCase(saveColumns.pending, (state) => {
        state.saving = true;
      })
      .addCase(saveColumns.fulfilled, (state) => {
        state.saving = false;
      })
      .addCase(saveColumns.rejected, (state) => {
        state.saving = false;
      })
      .addCase(logout.fulfilled, () => initialState)
      .addCase(clearAuth, () => initialState);
  },
});

export const { setColumns } = columnsSlice.actions;
export default columnsSlice.reducer;
