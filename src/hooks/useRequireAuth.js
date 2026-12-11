import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { openLoginPrompt } from "@/store/slices/uiSlice";

export default function useRequireAuth() {
  const dispatch = useDispatch();
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

  return useCallback(
    (action) => {
      if (!isAuthenticated) {
        dispatch(openLoginPrompt());
        return;
      }
      action();
    },
    [isAuthenticated, dispatch],
  );
}
