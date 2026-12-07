import { Bookmark, Heart, MessageCircle, Repeat2, Send } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { ROUTES } from "@/constants/routes";
import usePostInteractions from "@/hooks/usePostInteractions";
import { cn } from "@/lib/utils";
import formatCount from "@/utils/formatCount";

function ActionButton({
  icon: Icon,
  count = 0,
  label,
  onClick,
  active = false,
  activeClass,
}) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={active}
      title={label}
      onClick={onClick}
      className={cn(
        "hover:bg-accent/60 flex h-8 items-center gap-1.5 rounded-full px-2 text-[13px] transition-colors",
        active ? activeClass : "text-muted-foreground",
      )}
    >
      <Icon
        className="size-4.5"
        strokeWidth={active ? 2.25 : 1.75}
        fill={active && activeClass?.includes("red") ? "currentColor" : "none"}
      />
      {count > 0 && <span>{formatCount(count)}</span>}
    </button>
  );
}

function PostActions({ post }) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { isLiked, likesCount, isReposted, repostsCount, like, repost } =
    usePostInteractions(post);
  const comingSoon = () => toast.info(t("common.comingSoon"));

  return (
    <div className="mt-1 -ml-2 flex items-center">
      <ActionButton
        icon={Heart}
        count={likesCount}
        label={t("post.like")}
        active={isLiked}
        activeClass="text-red-500"
        onClick={like}
      />
      <ActionButton
        icon={MessageCircle}
        count={post.replies_count}
        label={t("post.comment")}
        onClick={() => navigate(ROUTES.postDetail(post.user.username, post.id))}
      />
      <ActionButton
        icon={Repeat2}
        count={repostsCount}
        label={t("post.repost")}
        active={isReposted}
        activeClass="text-emerald-500"
        onClick={repost}
      />
      <ActionButton icon={Send} label={t("post.share")} onClick={comingSoon} />
      <ActionButton
        icon={Bookmark}
        label={t("post.save")}
        onClick={comingSoon}
      />
    </div>
  );
}

export default PostActions;
