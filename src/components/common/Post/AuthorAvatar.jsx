import { Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import UserAvatar from "@/components/common/UserAvatar";
import { ROUTES } from "@/constants/routes";
import useFollow from "@/hooks/useFollow";
import UserHoverCard from "@/components/common/UserHoverCard";

function AuthorAvatar({ user, className = "size-10", hideFollow = false }) {
  const { t } = useTranslation();
  const { isFollowed, isMe, toggle } = useFollow(user);

  return (
    <div className="relative shrink-0 self-start">
      <UserHoverCard user={user}>
        <Link to={ROUTES.profile(user.username)}>
          <UserAvatar user={user} className={className} />
        </Link>
      </UserHoverCard>
      {!hideFollow && !isMe && !isFollowed && (
        <button
          type="button"
          aria-label={t("rightbar.follow")}
          onClick={toggle}
          className="bg-foreground text-background border-card absolute -right-1 -bottom-1 flex size-4.5 items-center justify-center rounded-full border-2"
        >
          <Plus className="size-3" strokeWidth={3} />
        </button>
      )}
    </div>
  );
}

export default AuthorAvatar;
