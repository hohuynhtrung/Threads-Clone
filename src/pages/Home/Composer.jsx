import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { openCreatePost } from "@/store/slices/uiSlice";
import UserAvatar from "@/components/common/UserAvatar";
import { Button } from "@/components/ui/button";

function Composer() {
  const { t } = useTranslation();
  const user = useSelector((state) => state.auth.user);

  const dispatch = useDispatch();
  const handleOpen = () => dispatch(openCreatePost());

  return (
    <div className="flex items-center gap-3 border-b px-5 py-4">
      <UserAvatar user={user} className="size-10" />
      <button
        type="button"
        onClick={handleOpen}
        className="text-muted-foreground flex-1 text-left text-[15px] cursor-text"
      >
        {t("feed.composerPlaceholder")}
      </button>
      <Button
        type="button"
        variant="outline"
        onClick={handleOpen}
        className="rounded-xl px-5 font-semibold"
      >
        {t("feed.post")}
      </Button>
    </div>
  );
}

export default Composer;
