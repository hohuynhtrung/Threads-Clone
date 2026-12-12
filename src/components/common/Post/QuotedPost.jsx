import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import UserAvatar from "@/components/common/UserAvatar";
import { ROUTES } from "@/constants/routes";
import formatTimeAgo from "@/utils/formatTimeAgo";
import PostMedia from "./PostMedia";
import VerifiedBadge from "./VerifiedBadge";

function QuotedPost({ post }) {
  const { t, i18n } = useTranslation();
  const { user } = post;

  return (
    <div className="mt-3 rounded-2xl border p-3">
      <div className="flex items-center gap-2">
        <UserAvatar user={user} className="size-5" />
        <Link
          to={ROUTES.profile(user.username)}
          className="truncate text-sm font-semibold hover:underline"
        >
          {user.username}
        </Link>
        {user.verified && <VerifiedBadge />}
        <span className="text-muted-foreground text-sm">
          {formatTimeAgo(post.created_at, t, i18n.resolvedLanguage)}
        </span>
      </div>
      {post.content && (
        <p className="mt-1.5 text-[15px] wrap-break-word whitespace-pre-wrap">
          {post.content}
        </p>
      )}
      <PostMedia urls={post.media_urls} compact post={post} />
    </div>
  );
}

export default QuotedPost;
