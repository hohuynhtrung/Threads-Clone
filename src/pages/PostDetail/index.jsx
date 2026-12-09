import { ArrowDownUp, ChevronDown } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import PageContainer from "@/components/common/PageContainer";
import Post from "@/components/common/Post";
import PostSkeleton from "@/components/common/Post/PostSkeleton";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import useInfiniteScroll from "@/hooks/useInfiniteScroll";
import NotFound from "@/pages/NotFound";
import PostDetailMain from "./PostDetailMain";
import ReplyBox from "./ReplyBox";
import usePostDetail from "./usePostDetail";
import ReplyThread from "./ReplyThread";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import { selectIsDeleted } from "@/store/slices/interactionSlice";

function PostDetailContent({ postId }) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { post, postStatus, retryPost, replies, loadMoreReplies, addReply } =
    usePostDetail(postId);
  const isDeleted = useSelector((state) =>
    post ? selectIsDeleted(state, post) : false,
  );

  useEffect(() => {
    if (isDeleted) handleBack();
  }, [isDeleted]);

  const handleBack = () => {
    if (window.history.state?.idx > 0) navigate(-1);
    else navigate(ROUTES.HOME);
  };

  const sentinelRef = useInfiniteScroll({
    onLoadMore: loadMoreReplies,
    disabled:
      postStatus !== "succeeded" ||
      replies.status !== "succeeded" ||
      !replies.hasMore,
  });

  const renderBody = () => {
    if (postStatus === "loading") {
      return (
        <>
          <PostSkeleton />
          <PostSkeleton />
        </>
      );
    }

    if (postStatus === "notFound") {
      return (
        <div className="flex flex-col items-center gap-3 px-6 py-16 text-center">
          <h2 className="text-lg font-semibold">
            {t("postDetail.notFoundTitle")}
          </h2>
          <p className="text-muted-foreground text-sm">
            {t("postDetail.notFoundDesc")}
          </p>
          <Button asChild className="rounded-xl">
            <Link to={ROUTES.HOME}>{t("Back Home")}</Link>
          </Button>
        </div>
      );
    }

    if (postStatus === "failed") {
      return (
        <div className="flex flex-col items-center gap-3 px-6 py-16 text-center">
          <p className="text-muted-foreground text-sm">
            {t("postDetail.error")}
          </p>
          <Button variant="outline" onClick={retryPost} className="rounded-xl">
            {t("feed.retry")}
          </Button>
        </div>
      );
    }

    return (
      <>
        <PostDetailMain post={post} />

        {/* Hàng sắp xếp (chưa có API lọc) */}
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
            <ReplyThread key={reply.id} post={reply} authorId={post.user_id} />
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
    );
  };

  return (
    <PageContainer title={t("postDetail.title")} onBack={handleBack}>
      {renderBody()}
    </PageContainer>
  );
}

function PostDetail() {
  const { username, postId } = useParams();

  if (!username.startsWith("@") || !/^\d+$/.test(postId)) return <NotFound />;

  return <PostDetailContent key={postId} postId={postId} />;
}

export default PostDetail;
