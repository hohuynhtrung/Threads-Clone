import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import AuthorAvatar from "@/components/common/Post/AuthorAvatar";
import PostActions from "@/components/common/Post/PostActions";
import PostMedia from "@/components/common/Post/PostMedia";
import QuotedPost from "@/components/common/Post/QuotedPost";
import VerifiedBadge from "@/components/common/Post/VerifiedBadge";
import { ROUTES } from "@/constants/routes";
import formatTimeAgo from "@/utils/formatTimeAgo";
import PostMenu from "@/components/common/PostMenu";
import usePostContent from "@/hooks/usePostContent";
import { useSelector } from "react-redux";
import MutedNotice from "@/components/common/Post/MutedNotice";
import UserHoverCard from "@/components/common/UserHoverCard";

function PostDetailMain({ post, hideMedia = false }) {
  const { t, i18n } = useTranslation();
  const { user, original_post: originalPost } = post;
  const content = usePostContent(post);
  const isMuteNotice = useSelector(
    (state) => !!state.interactions.muteNotices[post.id],
  );
  if (isMuteNotice) return <MutedNotice post={post} />;
  return (
    <article className="px-5 pt-5 pb-3">
      <div className="flex items-center gap-3">
        <AuthorAvatar user={user} />
        <div className="flex min-w-0 flex-1 items-center gap-1.5">
          <UserHoverCard user={user}>
            <Link
              to={ROUTES.profile(user.username)}
              className="truncate text-[15px] font-semibold hover:underline"
            >
              {user.username}
            </Link>
          </UserHoverCard>
          {user.verified && <VerifiedBadge />}
          <span className="text-muted-foreground shrink-0 text-sm">
            {formatTimeAgo(post.created_at, t, i18n.resolvedLanguage)}
          </span>
        </div>
        <PostMenu post={post} />
      </div>

      {content && (
        <p className="mt-3 text-[15px] leading-[1.45] wrap-break-word whitespace-pre-wrap">
          {content}
        </p>
      )}

      {!hideMedia && <PostMedia urls={post.media_urls} post={post} />}

      {post.is_quote && originalPost && <QuotedPost post={originalPost} />}

      <div className="mt-1">
        <PostActions post={post} />
      </div>
    </article>
  );
}

export default PostDetailMain;
