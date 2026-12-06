import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Loader2 } from "lucide-react";
import AppRoutes from "@/routes";
import { Toaster } from "@/components/ui/sonner";
import { AUTH_LOGOUT_EVENT } from "@/constants/storage";
import { clearAuth, initAuth } from "@/store/slices/authSlice";

function App() {
  const dispatch = useDispatch();
  const isInitialized = useSelector((state) => state.auth.isInitialized);

  useEffect(() => {
    dispatch(initAuth());
  }, [dispatch]);

  // Refresh token hết hạn -> interceptor phát sự kiện này
  useEffect(() => {
    const handleLogout = () => dispatch(clearAuth());
    window.addEventListener(AUTH_LOGOUT_EVENT, handleLogout);
    return () => window.removeEventListener(AUTH_LOGOUT_EVENT, handleLogout);
  }, [dispatch]);

  return (
    <>
      {isInitialized ? (
        <AppRoutes />
      ) : (
        <div className="bg-background flex min-h-screen items-center justify-center">
          <Loader2 className="text-muted-foreground size-8 animate-spin" />
        </div>
      )}
      <Toaster />
    </>
  );
}

export default App;
