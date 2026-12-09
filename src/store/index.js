import { configureStore } from "@reduxjs/toolkit";
import authReducer from "@/store/slices/authSlice";
import feedReducer from "@/store/slices/feedSlice";
import uiReducer from "@/store/slices/uiSlice";
import interactionReducer from "@/store/slices/interactionSlice";
import columnsReducer from "@/store/slices/columnsSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    feed: feedReducer,
    ui: uiReducer,
    interactions: interactionReducer,
    columns: columnsReducer,
  },
});
