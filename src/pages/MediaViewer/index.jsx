import { useCallback, useEffect, useRef } from "react";
import {
  ArrowDownUp,
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Loader2,
  X,
} from "lucide-react";
import {
  Navigate,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import PostSkeleton from "@/components/common/Post/PostSkeleton";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import useInfiniteScroll from "@/hooks/useInfiniteScroll";
import NotFound from "@/pages/NotFound";
import PostDetailMain from "@/pages/PostDetail/PostDetailMain";
import ReplyBox from "@/pages/PostDetail/ReplyBox";
import ReplyThread from "@/pages/PostDetail/ReplyThread";
import usePostDetail from "@/pages/PostDetail/usePostDetail";

const VIDEO_REGEX = /\.(mp4|webm|mov)(\?.*)?$/i;
const clamp = (n, min, max) => Math.min(Math.max(n, min), max);

const roundButton =
  "flex size-11 items-center justify-center rounded-full bg-neutral-800/80 text-white backdrop-blur hover:bg-neutral-700";

function ViewerContent({ username, postId }) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const panelRef = useRef(null);
  const { post, postStatus, retryPost, replies, loadMoreReplies, addReply } =
    usePostDetail(postId);

  const detailPath = ROUTES.postDetail(username, postId);
  const urls = post?.media_urls ?? [];
  const index = clamp(
    Number(searchParams.get("i")) || 0,
    0,
    Math.max(urls.length - 1, 0),
  );
  const current = urls[index];

  // Có lịch sử thì quay lại, mở thẳng từ link thì về trang chi tiết
  const close = useCallback(() => {
    if (window.history.state?.idx > 0) navigate(-1);
    else navigate(detailPath, { replace: true });
  }, [navigate, detailPath]);

  const go = useCallback(
    (delta) => {
      const next = index + delta;
      if (next < 0 || next > urls.length - 1) return;
      setSearchParams({ i: String(next) }, { replace: true });
    },
    [index, urls.length, setSearchParams],
  );

  useEffect(() => {
    const onKey = (e) => {
      if (e.defaultPrevented) return;
      if (
        e.target instanceof Element &&
        e.target.closest("input, textarea, [contenteditable]")
      ) {
        return;
      }
      if (document.querySelector("[role='dialog'], [role='menu']")) return;

      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "ArrowRight") go(1);
    };

    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [close, go]);

  const sentinelRef = useInfiniteScroll({
    onLoadMore: loadMoreReplies,
    disabled:
      postStatus !== "succeeded" ||
      replies.status !== "succeeded" ||
      !replies.hasMore,
    rootRef: panelRef,
  });

  if (postStatus === "notFound") return <NotFound />;
  if (postStatus === "succeeded" && urls.length === 0) {
    return <Navigate to={detailPath} replace />;
  }

  return (
    <div className="bg-background fixed inset-0 z-40 flex flex-col lg:flex-row">
      <div className="relative h-[55dvh] shrink-0 bg-black lg:h-auto lg:flex-1">
        <button
          type="button"
          onClick={close}
          aria-label={t("mediaViewer.close")}
          className={`${roundButton} absolute top-5 left-5 z-10`}
        >
          <X className="size-6" />
        </button>

        {postStatus === "loading" && (
          <div className="absolute inset-0 flex items-center justify-center text-white/70">
            <Loader2 className="size-8 animate-spin" />
          </div>
        )}

        {current &&
          (VIDEO_REGEX.test(current) ? (
            <video
              key={current}
              src={current}
              controls
              autoPlay
              playsInline
              className="absolute inset-0 size-full object-contain"
            />
          ) : (
            <img
              key={current}
              src={current}
              alt=""
              className="absolute inset-0 size-full object-contain"
            />
          ))}

        {urls.length > 1 && (
          <>
            {index > 0 && (
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label={t("mediaViewer.prev")}
                className={`${roundButton} absolute top-1/2 left-5 z-10 -translate-y-1/2`}
              >
                <ArrowLeft className="size-6" />
              </button>
            )}
            {index < urls.length - 1 && (
              <button
                type="button"
                onClick={() => go(1)}
                aria-label={t("mediaViewer.next")}
                className={`${roundButton} absolute top-1/2 right-5 z-10 -translate-y-1/2`}
              >
                <ArrowRight className="size-6" />
              </button>
            )}
            <span className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black/60 px-3 py-1 text-[13px] text-white">
              {t("mediaViewer.count", {
                current: index + 1,
                total: urls.length,
              })}
            </span>
          </>
        )}
      </div>

      <aside
        ref={panelRef}
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain lg:w-115 lg:flex-none lg:border-l"
      >
        {postStatus === "loading" && (
          <>
            <PostSkeleton />
            <PostSkeleton />
          </>
        )}

        {postStatus === "failed" && (
          <div className="flex flex-col items-center gap-3 px-6 py-16 text-center">
            <p className="text-muted-foreground text-sm">
              {t("postDetail.error")}
            </p>
            <Button
              variant="outline"
              onClick={retryPost}
              className="rounded-xl"
            >
              {t("feed.retry")}
            </Button>
          </div>
        )}

        {postStatus === "succeeded" && (
          <>
            <PostDetailMain post={post} hideMedia />

            <div className="flex items-center border-t px-5 py-3">
              <button
                type="button"
                onClick={() => toast.info(t("common.comingSoon"))}
                className="flex items-center gap-2 text-[15px] font-semibold"
              >
                <ArrowDownUp className="size-5" />
                {t("postDetail.sortTop")}
                <ChevronDown className="text-muted-foreground size-4" />
              </button>
            </div>

            <ReplyBox post={post} onCreated={addReply} />

            <div className="border-t">
              {replies.items.map((reply) => (
                <ReplyThread
                  key={reply.id}
                  post={reply}
                  authorId={post.user_id}
                />
              ))}

              {replies.items.length > 0 && (
                <div ref={sentinelRef} aria-hidden="true" />
              )}

              {replies.status === "loading" && (
                <>
                  <PostSkeleton />
                  <PostSkeleton />
                </>
              )}

              {replies.status === "failed" && (
                <div className="flex flex-col items-center gap-3 px-6 py-10 text-center">
                  <p className="text-muted-foreground text-sm">
                    {replies.error?.message || t("postDetail.repliesError")}
                  </p>
                  <Button
                    variant="outline"
                    onClick={loadMoreReplies}
                    className="rounded-xl"
                  >
                    {t("feed.retry")}
                  </Button>
                </div>
              )}

              {replies.status === "succeeded" && replies.items.length === 0 && (
                <p className="text-muted-foreground px-6 py-12 text-center text-sm">
                  {t("postDetail.noReplies")}
                </p>
              )}
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

function MediaViewer() {
  const { username, postId } = useParams();

  if (!username.startsWith("@") || !/^\d+$/.test(postId)) return <NotFound />;

  return (
    <ViewerContent key={postId} username={username.slice(1)} postId={postId} />
  );
}

export default MediaViewer;
