import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import FollowButton from "@/components/common/FollowButton";
import VerifiedBadge from "@/components/common/Post/VerifiedBadge";
import UserAvatar from "@/components/common/UserAvatar";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { ROUTES } from "@/constants/routes";
import useFollow from "@/hooks/useFollow";
import useFollowersCount from "@/hooks/useFollowersCount";
import formatCount from "@/utils/formatCount";

function Card({ user, open }) {
  const { t } = useTranslation();
  const { isFollowed, isMe } = useFollow(user);
  const count = useFollowersCount(user.id, isFollowed, open);
  const profilePath = ROUTES.profile(user.username);

  return (
    <div className="p-5">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <Link
            to={profilePath}
            className="flex items-center gap-1.5 text-[19px] font-bold hover:underline"
          >
            <span className="truncate">{user.name || user.username}</span>
            {user.verified && <VerifiedBadge />}
          </Link>
          <p className="mt-0.5 truncate text-[15px]">{user.username}</p>
          {user.bio && (
            <p className="mt-3 line-clamp-2 text-[15px] wrap-break-word">
              {user.bio}
            </p>
          )}
        </div>
        <Link to={profilePath} className="shrink-0">
          <UserAvatar user={user} className="size-15" />
        </Link>
      </div>

      {count != null && (
        <p className="text-muted-foreground mt-4 text-[15px]">
          {t("profile.followers", { value: formatCount(count) })}
        </p>
      )}

      {!isMe && (
        <div className="mt-4 flex gap-2">
          <FollowButton
            user={user}
            followLabel={t("rightbar.follow")}
            followingLabel={t("profile.following")}
            className="h-9 flex-1 text-[15px]"
          />
          <button
            type="button"
            onClick={() => toast.info(t("common.comingSoon"))}
            className="hover:bg-accent/60 h-9 flex-1 rounded-xl border text-[15px] font-semibold"
          >
            {t("profile.message")}
          </button>
        </div>
      )}
    </div>
  );
}

function UserHoverCard({ user, children }) {
  const [open, setOpen] = useState(false);

  return (
    <HoverCard open={open} onOpenChange={setOpen}>
      <HoverCardTrigger delay={400} closeDelay={150} render={children} />
      <HoverCardContent
        align="start"
        side="bottom"
        className="w-85 rounded-3xl p-0"
        onClick={(e) => e.stopPropagation()}
      >
        <Card user={user} open={open} />
      </HoverCardContent>
    </HoverCard>
  );
}

export default UserHoverCard;
