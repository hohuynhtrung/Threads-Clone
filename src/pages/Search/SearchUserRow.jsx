import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import FollowButton from "@/components/common/FollowButton";
import VerifiedBadge from "@/components/common/Post/VerifiedBadge";
import UserAvatar from "@/components/common/UserAvatar";
import { ROUTES } from "@/constants/routes";
import formatCount from "@/utils/formatCount";
import Highlight from "./Highlight";

function SearchUserRow({ user, query = "", detailed = false, onNavigate }) {
  const { t } = useTranslation();
  const profilePath = ROUTES.profile(user.username);

  return (
    <div className="flex items-start gap-3 px-5 py-3">
      <Link to={profilePath} onClick={onNavigate} className="shrink-0">
        <UserAvatar user={user} className="size-12" />
      </Link>

      <Link to={profilePath} onClick={onNavigate} className="min-w-0 flex-1">
        <span className="flex items-center gap-1 text-[15px] font-medium">
          <span className="truncate">
            <Highlight text={user.username} query={query} />
          </span>
          {user.verified && <VerifiedBadge />}
        </span>
        <span className="text-muted-foreground block truncate text-[15px]">
          <Highlight text={user.name ?? ""} query={query} />
        </span>
        {detailed && user.bio && (
          <span className="mt-1 line-clamp-2 block text-sm">{user.bio}</span>
        )}
        {detailed && typeof user.followers_count === "number" && (
          <span className="text-muted-foreground mt-1 block text-sm">
            {t("rightbar.followers", {
              value: formatCount(user.followers_count),
            })}
          </span>
        )}
      </Link>

      <FollowButton
        user={user}
        followLabel={t("rightbar.follow")}
        followingLabel={t("profile.following")}
        className="h-10 shrink-0 px-5 text-[15px]"
      />
    </div>
  );
}

export default SearchUserRow;
