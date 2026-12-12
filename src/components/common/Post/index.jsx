import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ROUTES } from "@/constants/routes";
import { cn } from "@/lib/utils";
import { useSelector } from "react-redux";
import formatTimeAgo from "@/utils/formatTimeAgo";
import AuthorAvatar from "./AuthorAvatar";
import PostActions from "./PostActions";
import PostMedia from "./PostMedia";
import QuotedPost from "./QuotedPost";
import VerifiedBadge from "./VerifiedBadge";
import PostMenu from "@/components/common/PostMenu";
import usePostContent from "@/hooks/usePostContent";
import MutedNotice from "./MutedNotice";
import { selectIsDeleted } from "@/store/slices/interactionSlice";
import UserHoverCard from "@/components/common/UserHoverCard";

function Post({
  post,
  authorId,
  bordered = true,
  hasChildren = false,
  nested = false,
}) {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { user, original_post: originalPost } = post;
  const detailPath = ROUTES.postDetail(user.username, post.id);
  const content = usePostContent(post);
  const isMuteNotice = useSelector(
    (state) => !!state.interactions.muteNotices[post.id],
  );
  const isDeleted = useSelector((state) => selectIsDeleted(state, post));

  const handleOpen = (e) => {
    if (
      e.target.closest(
        "a, button, video, input, textarea, [role='menu'], [role='menuitem']",
      )
    )
      return;
    if (window.getSelection()?.toString()) return;
    navigate(detailPath);
  };

  if (isMuteNotice) return <MutedNotice post={post} />;
  if (isDeleted) return null;

  return (
    <article
      onClick={handleOpen}
      className={cn(
        "flex cursor-pointer gap-3 px-5",
        nested ? "py-2.5" : "py-4",
        hasChildren && "pb-0",
        bordered && "border-b last:border-b-0",
      )}
    >
      <div className="flex flex-col items-center self-stretch">
        <AuthorAvatar
          user={user}
          className={nested ? "size-8" : "size-10"}
          hideFollow={nested}
        />
        {hasChildren && (
          <span className="bg-border mt-2 w-0.5 flex-1 rounded-full" />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          <UserHoverCard user={user}>
            <Link
              to={ROUTES.profile(user.username)}
              className="truncate text-[15px] font-semibold hover:underline"
            >
              {user.username}
            </Link>
          </UserHoverCard>
          {user.verified && <VerifiedBadge />}
          <Link
            to={detailPath}
            className="text-muted-foreground shrink-0 text-sm hover:underline"
          >
            {formatTimeAgo(post.created_at, t, i18n.resolvedLanguage)}
          </Link>
          {authorId === user.id && (
            <span className="text-muted-foreground shrink-0 text-sm">
              · {t("post.author")}
            </span>
          )}

          <PostMenu post={post} />
        </div>

        {content && (
          <p className="mt-0.5 text-[15px] leading-[1.4] wrap-break-word whitespace-pre-wrap">
            {content}
          </p>
        )}

        <PostMedia urls={post.media_urls} post={post} />

        {post.is_quote && originalPost && <QuotedPost post={originalPost} />}

        <PostActions post={post} />
      </div>
    </article>
  );
}

export default Post;
