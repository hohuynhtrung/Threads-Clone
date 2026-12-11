import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { cn } from "@/lib/utils";
import BottomNav from "./BottomNav";
import MobileHeader from "./MobileHeader";
import RightSidebar from "./RightSidebar";
import Sidebar from "./Sidebar";
import useNavItems from "./useNavItems";
import { ROUTES } from "@/constants/routes";
import { openCreatePost, openLoginPrompt } from "@/store/slices/uiSlice";
import CreatePostModal from "@/components/common/CreatePostModal";
import useBoardMode from "@/hooks/useBoardMode";
import EditPostModal from "@/components/common/EditPostModal";
import LoginPromptModal from "@/components/common/LoginPromptModal";

function DefaultLayout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const { enabled: boardMode } = useBoardMode();
  const { pathname } = useLocation();
  const wide = pathname === ROUTES.INSIGHTS || pathname === ROUTES.MESSAGES;

  const handleCreate = () => {
    dispatch(isAuthenticated ? openCreatePost() : openLoginPrompt());
  };

  const items = useNavItems({ onCreate: handleCreate });

  return (
    <div
      className={cn(
        "bg-background min-h-dvh",
        isAuthenticated && "lg:pl-75",
        isAuthenticated && !boardMode && !wide && "xl:pr-95",
      )}
    >
      <MobileHeader />
      <Sidebar items={items} onCreate={handleCreate} />

      <main
        className={cn(
          "w-full pb-[calc(3.5rem+env(safe-area-inset-bottom))] md:pb-0",
          !boardMode && !wide && "mx-auto max-w-160",
        )}
      >
        <Outlet />
      </main>

      {isAuthenticated && !boardMode && !wide && <RightSidebar />}
      <BottomNav items={items} />
      {isAuthenticated && <CreatePostModal />}
      {isAuthenticated && <EditPostModal />}
      <LoginPromptModal />
    </div>
  );
}

export default DefaultLayout;
