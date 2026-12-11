import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { ROUTES } from "@/constants/routes";
import { closeLoginPrompt } from "@/store/slices/uiSlice";

function LoginPromptModal() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const open = useSelector((state) => state.ui.loginPromptOpen);

  const handleLogin = () => {
    dispatch(closeLoginPrompt());
    navigate(ROUTES.LOGIN, { state: { from: location } });
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(value) => !value && dispatch(closeLoginPrompt())}
    >
      <DialogContent
        showCloseButton={false}
        onClick={(e) => e.stopPropagation()}
        className="gap-0 rounded-3xl p-0 sm:max-w-130 [&>button]:hidden"
      >
        <div className="px-8 pt-14 pb-12 text-center">
          <DialogTitle className="text-[34px] leading-tight font-extrabold">
            {t("loginPrompt.title")}
          </DialogTitle>
          <DialogDescription className="text-muted-foreground mx-auto mt-5 max-w-90 text-[15px]">
            {t("loginPrompt.desc")}
          </DialogDescription>

          <button
            type="button"
            onClick={handleLogin}
            className="bg-foreground text-background mt-10 h-14 w-full rounded-2xl text-[17px] font-semibold transition-opacity hover:opacity-90"
          >
            {t("auth.loginButton")}
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default LoginPromptModal;
