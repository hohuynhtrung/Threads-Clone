import { useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { ROUTES } from "@/constants/routes";
import useColumns from "@/hooks/useColumns";
import useMediaQuery from "@/hooks/useMediaQuery";

export default function useBoardMode() {
  const { pathname } = useLocation();
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const { keys } = useColumns();

  return {
    keys,
    enabled:
      isAuthenticated &&
      isDesktop &&
      pathname === ROUTES.HOME &&
      keys.length > 1,
  };
}
