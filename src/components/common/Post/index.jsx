import { Ellipsis } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { ROUTES } from "@/constants/routes";
import { cn } from "@/lib/utils";
import formatTimeAgo from "@/utils/formatTimeAgo";
import AuthorAvatar from "./AuthorAvatar";
import PostActions from "./PostActions";
import PostMedia from "./PostMedia";
import QuotedPost from "./QuotedPost";
import VerifiedBadge from "./VerifiedBadge";

// authorId: id chủ bài viết gốc, dùng để gắn nhãn "Tác giả" cho reply của họ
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

  const handleOpen = (e) => {
    // Bỏ qua khi bấm vào link/nút/video hoặc đang bôi đen chữ
    if (e.target.closest("a, button, video, input, textarea")) return;
    if (window.getSelection()?.toString()) return;
    navigate(detailPath);
  };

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
      {/* Cột avatar + đường dọc nối xuống reply con */}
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
          <Link
            to={ROUTES.profile(user.username)}
            className="truncate text-[15px] font-semibold hover:underline"
          >
            {user.username}
          </Link>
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

          <button
            type="button"
            aria-label={t("post.more")}
            onClick={() => toast.info(t("common.comingSoon"))}
            className="text-muted-foreground hover:bg-accent/60 ml-auto flex size-8 items-center justify-center rounded-full"
          >
            <Ellipsis className="size-5" />
          </button>
        </div>

        {post.content && (
          <p className="mt-0.5 text-[15px] leading-[1.4] wrap-break-word whitespace-pre-wrap">
            {post.content}
          </p>
        )}

        <PostMedia urls={post.media_urls} />

        {post.is_quote && originalPost && <QuotedPost post={originalPost} />}

        <PostActions post={post} />
      </div>
    </article>
  );
}

export default Post;
