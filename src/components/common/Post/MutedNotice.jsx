import { useDispatch } from "react-redux";
import { useTranslation } from "react-i18next";
import { unmuteUser } from "@/store/slices/interactionSlice";

function MutedNotice({ post }) {
  const { t } = useTranslation();
  const dispatch = useDispatch();

  return (
    <div className="border-b px-5 py-3 last:border-b-0">
      <div className="bg-muted/60 flex items-center justify-between gap-4 rounded-xl px-4 py-3">
        <p className="text-muted-foreground text-[13px]">
          {t("postMenu.mutedNotice", { username: post.user.username })}
        </p>
        <button
          type="button"
          onClick={() => dispatch(unmuteUser(post))}
          className="text-muted-foreground hover:text-foreground shrink-0 text-[13px] font-semibold"
        >
          {t("postMenu.undo")}
        </button>
      </div>
    </div>
  );
}

export default MutedNotice;
