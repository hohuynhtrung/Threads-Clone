import { createSlice } from "@reduxjs/toolkit";
import { clearAuth, logout } from "@/store/slices/authSlice";

const uiSlice = createSlice({
  name: "ui",
  initialState: {
    createPostOpen: false,
    quoteTarget: null,
    editPostOpen: false,
    editTarget: null,
  },
  reducers: {
    openCreatePost(state) {
      state.createPostOpen = true;
      state.quoteTarget = null;
    },
    openQuotePost(state, action) {
      state.createPostOpen = true;
      state.quoteTarget = action.payload;
    },
    closeCreatePost(state) {
      state.createPostOpen = false;
    },
    openEditPost(state, action) {
      state.editPostOpen = true;
      state.editTarget = action.payload;
    },
    closeEditPost(state) {
      state.editPostOpen = false;
    },
  },
  extraReducers: (builder) => {
    const reset = (state) => {
      state.createPostOpen = false;
      state.quoteTarget = null;
      state.editPostOpen = false;
      state.editTarget = null;
    };
    builder.addCase(logout.fulfilled, reset).addCase(clearAuth, reset);
  },
});

export const {
  openCreatePost,
  openQuotePost,
  closeCreatePost,
  openEditPost,
  closeEditPost,
} = uiSlice.actions;
export default uiSlice.reducer;
