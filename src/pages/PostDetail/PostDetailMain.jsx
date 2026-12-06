import { Ellipsis } from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import AuthorAvatar from "@/components/common/Post/AuthorAvatar";
import PostActions from "@/components/common/Post/PostActions";
import PostMedia from "@/components/common/Post/PostMedia";
import QuotedPost from "@/components/common/Post/QuotedPost";
import VerifiedBadge from "@/components/common/Post/VerifiedBadge";
import { ROUTES } from "@/constants/routes";
import formatTimeAgo from "@/utils/formatTimeAgo";

function PostDetailMain({ post }) {
  const { t, i18n } = useTranslation();
  const { user, original_post: originalPost } = post;

  return (
    <article className="px-5 pt-5 pb-3">
      <div className="flex items-center gap-3">
        <AuthorAvatar user={user} />
        <div className="flex min-w-0 flex-1 items-center gap-1.5">
          <Link
            to={ROUTES.profile(user.username)}
            className="truncate text-[15px] font-semibold hover:underline"
          >
            {user.username}
          </Link>
          {user.verified && <VerifiedBadge />}
          <span className="text-muted-foreground shrink-0 text-sm">
            {formatTimeAgo(post.created_at, t, i18n.resolvedLanguage)}
          </span>
        </div>
        <button
          type="button"
          aria-label={t("post.more")}
          onClick={() => toast.info(t("common.comingSoon"))}
          className="text-muted-foreground hover:bg-accent/60 flex size-8 items-center justify-center rounded-full"
        >
          <Ellipsis className="size-5" />
        </button>
      </div>

      {post.content && (
        <p className="mt-3 text-[15px] leading-[1.45] break-words whitespace-pre-wrap">
          {post.content}
        </p>
      )}

      <PostMedia urls={post.media_urls} />

      {post.is_quote && originalPost && <QuotedPost post={originalPost} />}

      <div className="mt-1">
        <PostActions post={post} />
      </div>
    </article>
  );
}

export default PostDetailMain;
