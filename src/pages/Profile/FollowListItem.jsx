import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import VerifiedBadge from "@/components/common/Post/VerifiedBadge";
import UserAvatar from "@/components/common/UserAvatar";
import { ROUTES } from "@/constants/routes";
import { cn } from "@/lib/utils";

function FollowListItem({ user, variant, onNavigate }) {
  const { t } = useTranslation();
  const currentUserId = useSelector((state) => state.auth.user?.id);
  const isFollowing = variant === "following";

  return (
    <div className="flex items-center gap-3 px-6 py-3">
      <Link
        to={ROUTES.profile(user.username)}
        onClick={onNavigate}
        className="shrink-0"
      >
        <UserAvatar user={user} className="size-12" />
      </Link>

      <Link
        to={ROUTES.profile(user.username)}
        onClick={onNavigate}
        className="min-w-0 flex-1"
      >
        <span className="flex items-center gap-1 text-[15px] font-semibold">
          <span className="truncate">{user.username}</span>
          {user.verified && <VerifiedBadge />}
        </span>
        <span className="text-muted-foreground block truncate text-[15px]">
          {user.name}
        </span>
      </Link>

      {currentUserId !== user.id && (
        <button
          type="button"
          onClick={() => toast.info(t("common.comingSoon"))}
          className={cn(
            "h-9 shrink-0 rounded-xl px-5 text-[15px] font-semibold transition-opacity hover:opacity-90",
            isFollowing
              ? "text-foreground border bg-transparent"
              : "bg-foreground text-background",
          )}
        >
          {isFollowing ? t("profile.following") : t("profile.followBack")}
        </button>
      )}
    </div>
  );
}

export default FollowListItem;
