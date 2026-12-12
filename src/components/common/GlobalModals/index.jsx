import { useSelector } from "react-redux";
import CreatePostModal from "@/components/common/CreatePostModal";
import EditPostModal from "@/components/common/EditPostModal";
import LoginPromptModal from "@/components/common/LoginPromptModal";

function GlobalModals() {
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

  return (
    <>
      {isAuthenticated && <CreatePostModal />}
      {isAuthenticated && <EditPostModal />}
      <LoginPromptModal />
    </>
  );
}

export default GlobalModals;
