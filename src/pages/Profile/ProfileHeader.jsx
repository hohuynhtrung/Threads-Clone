import { useState } from "react";
import { Bell, Ellipsis } from "lucide-react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import UserAvatar from "@/components/common/UserAvatar";
import VerifiedBadge from "@/components/common/Post/VerifiedBadge";
import { Button } from "@/components/ui/button";
import formatCount from "@/utils/formatCount";
import FollowButton from "@/components/common/FollowButton";
import ImageLightbox from "@/components/common/ImageLightbox";

const buttonClass = "h-9 flex-1 rounded-xl text-[15px] font-semibold";

function ProfileHeader({
  user,
  isMe,
  followersCount,
  onOpenFollowers,
  onEdit,
}) {
  const { t } = useTranslation();
  const comingSoon = () => toast.info(t("common.comingSoon"));
  const [avatarOpen, setAvatarOpen] = useState(false);

  return (
    <section className="px-6 pt-5">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h2 className="flex items-center gap-1.5 text-2xl font-bold">
            <span className="truncate">{user.name || user.username}</span>
            {user.verified && <VerifiedBadge />}
          </h2>
          <p className="mt-0.5 text-[15px]">{user.username}</p>
          {user.bio && (
            <p className="mt-4 text-[15px] wrap-break-word whitespace-pre-wrap">
              {user.bio}
            </p>
          )}
        </div>
        {user.avatar_url ? (
          <button
            type="button"
            onClick={() => setAvatarOpen(true)}
            aria-label={t("profile.viewAvatar")}
            className="shrink-0 cursor-zoom-in rounded-full"
          >
            <UserAvatar user={user} className="size-21" />
          </button>
        ) : (
          <UserAvatar user={user} className="size-21 shrink-0" />
        )}
        {avatarOpen && (
          <ImageLightbox
            src={user.avatar_url}
            alt={user.username}
            onClose={() => setAvatarOpen(false)}
          />
        )}
      </div>

      <div className="mt-4 flex items-center justify-between">
        {typeof followersCount === "number" ? (
          <button
            type="button"
            onClick={onOpenFollowers}
            className="text-muted-foreground hover:text-foreground text-[15px] hover:underline"
          >
            {t("profile.followers", { value: formatCount(followersCount) })}
          </button>
        ) : (
          <span />
        )}
        {!isMe && (
          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label={t("profile.notifications")}
              onClick={comingSoon}
              className="hover:bg-accent/60 flex size-9 items-center justify-center rounded-full"
            >
              <Bell className="size-6" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              aria-label={t("More")}
              onClick={comingSoon}
              className="hover:bg-accent/60 flex size-9 items-center justify-center rounded-full"
            >
              <Ellipsis className="size-6" strokeWidth={1.75} />
            </button>
          </div>
        )}
      </div>

      <div className="mt-4 flex gap-2">
        {isMe ? (
          <>
            <Button variant="outline" onClick={onEdit} className={buttonClass}>
              {t("profile.editProfile")}
            </Button>
            <Button
              variant="outline"
              onClick={comingSoon}
              className={buttonClass}
            >
              {t("profile.viewInsights")}
            </Button>
          </>
        ) : (
          <>
            <FollowButton
              user={user}
              followLabel={t("rightbar.follow")}
              followingLabel={t("profile.following")}
              className={buttonClass}
            />
            <Button
              variant="outline"
              onClick={comingSoon}
              className={buttonClass}
            >
              {t("profile.message")}
            </Button>
          </>
        )}
      </div>
    </section>
  );
}

export default ProfileHeader;
