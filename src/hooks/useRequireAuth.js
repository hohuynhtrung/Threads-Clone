import { useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { ROUTES } from "@/constants/routes";

export default function useRequireAuth() {
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const navigate = useNavigate();
  const location = useLocation();

  return useCallback(
    (action) => {
      if (!isAuthenticated) {
        navigate(ROUTES.LOGIN, { state: { from: location } });
        return;
      }
      action();
    },
    [isAuthenticated, navigate, location],
  );
}
