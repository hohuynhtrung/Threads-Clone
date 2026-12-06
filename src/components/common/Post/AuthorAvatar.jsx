import { Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import UserAvatar from "@/components/common/UserAvatar";
import { ROUTES } from "@/constants/routes";

function AuthorAvatar({ user, className = "size-10", hideFollow = false }) {
  const { t } = useTranslation();
  const currentUserId = useSelector((state) => state.auth.user?.id);

  return (
    <div className="relative shrink-0 self-start">
      <Link to={ROUTES.profile(user.username)}>
        <UserAvatar user={user} className={className} />
      </Link>
      {!hideFollow && currentUserId !== user.id && (
        <button
          type="button"
          aria-label={t("rightbar.follow")}
          onClick={() => toast.info(t("common.comingSoon"))}
          className="bg-foreground text-background border-card absolute -right-1 -bottom-1 flex size-4.5 items-center justify-center rounded-full border-2"
        >
          <Plus className="size-3" strokeWidth={3} />
        </button>
      )}
    </div>
  );
}

export default AuthorAvatar;
