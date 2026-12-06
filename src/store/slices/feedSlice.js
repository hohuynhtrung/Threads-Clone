import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import postService from "@/services/postService";
import getApiError from "@/utils/getApiError";
import { clearAuth, login, logout, register } from "@/store/slices/authSlice";

const PER_PAGE = 10;

export const fetchFeed = createAsyncThunk(
  "feed/fetch",
  async ({ page = 1 }, { rejectWithValue }) => {
    try {
      const res = await postService.getFeed({ page, per_page: PER_PAGE });
      return { items: res.data ?? [], pagination: res.pagination };
    } catch (error) {
      return rejectWithValue(getApiError(error));
    }
  },
  {
    condition: (_, { getState }) => getState().feed.status !== "loading",
  },
);

export const createPost = createAsyncThunk(
  "feed/createPost",
  async (payload, { rejectWithValue }) => {
    try {
      const res = await postService.createPost(payload);
      return res.data; // bài viết mới, đã kèm user
    } catch (error) {
      return rejectWithValue(getApiError(error));
    }
  },
);

const initialState = {
  items: [],
  page: 0,
  hasMore: true,
  status: "idle",
  error: null,
};

const feedSlice = createSlice({
  name: "feed",
  initialState,
  reducers: {
    resetFeed: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchFeed.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchFeed.fulfilled, (state, action) => {
        const { items, pagination } = action.payload;

        const existingIds = new Set(state.items.map((post) => post.id));
        state.items.push(...items.filter((post) => !existingIds.has(post.id)));

        state.page = pagination?.current_page ?? state.page + 1;
        state.hasMore = pagination
          ? pagination.current_page < pagination.last_page
          : items.length >= PER_PAGE;
        state.status = "succeeded";
      })
      .addCase(fetchFeed.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload ?? { message: action.error.message };
      })
      .addCase(createPost.fulfilled, (state, action) => {
        if (!state.items.some((post) => post.id === action.payload.id)) {
          state.items.unshift(action.payload);
        }
      })
      .addCase(login.fulfilled, () => initialState)
      .addCase(register.fulfilled, () => initialState)
      .addCase(logout.fulfilled, () => initialState)
      .addCase(clearAuth, () => initialState);
  },
});

export const { resetFeed } = feedSlice.actions;
export default feedSlice.reducer;
