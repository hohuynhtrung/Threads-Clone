import { createSlice } from "@reduxjs/toolkit";
import { clearAuth, logout } from "@/store/slices/authSlice";

const uiSlice = createSlice({
  name: "ui",
  initialState: { createPostOpen: false },
  reducers: {
    openCreatePost(state) {
      state.createPostOpen = true;
    },
    closeCreatePost(state) {
      state.createPostOpen = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(logout.fulfilled, (state) => {
        state.createPostOpen = false;
      })
      .addCase(clearAuth, (state) => {
        state.createPostOpen = false;
      });
  },
});

export const { openCreatePost, closeCreatePost } = uiSlice.actions;
export default uiSlice.reducer;
