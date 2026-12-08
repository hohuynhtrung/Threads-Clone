import { useMemo } from "react";
import { CircleEllipsis } from "lucide-react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import PageContainer from "@/components/common/PageContainer";
import Post from "@/components/common/Post";
import PostSkeleton from "@/components/common/Post/PostSkeleton";
import { Button } from "@/components/ui/button";
import useInfiniteScroll from "@/hooks/useInfiniteScroll";
import useScannedPosts from "@/hooks/useScannedPosts";

function PostCollection({ title, isMatch, emptyTitle, emptyDesc }) {
  const { t } = useTranslation();
  const { items, status, hasMore, error, loadMore } = useScannedPosts(isMatch);

  const sentinelRef = useInfiniteScroll({
    onLoadMore: loadMore,
    disabled: status !== "succeeded" || !hasMore,
  });

  // Bài mới nhất lên trước
  const sorted = useMemo(
    () =>
      [...items].sort(
        (a, b) => new Date(b.created_at) - new Date(a.created_at),
      ),
    [items],
  );

  return (
    <PageContainer
      title={title}
      actions={
        <button
          type="button"
          aria-label={t("nav.more")}
          onClick={() => toast.info(t("common.comingSoon"))}
          className="hover:bg-accent/60 flex size-10 items-center justify-center rounded-full"
        >
          <CircleEllipsis className="size-6" strokeWidth={1.75} />
        </button>
      }
    >
      {sorted.map((post) => (
        <Post key={post.id} post={post} />
      ))}

      {items.length > 0 && <div ref={sentinelRef} aria-hidden="true" />}

      {status === "loading" &&
        Array.from({ length: items.length ? 2 : 4 }, (_, i) => (
          <PostSkeleton key={i} />
        ))}

      {status === "failed" && (
        <div className="flex flex-col items-center gap-3 px-6 py-10 text-center">
          <p className="text-muted-foreground text-sm">
            {error?.message || t("collection.error")}
          </p>
          <Button variant="outline" onClick={loadMore} className="rounded-xl">
            {t("feed.retry")}
          </Button>
        </div>
      )}

      {status === "succeeded" && items.length === 0 && (
        <div className="px-6 py-20 text-center">
          <h2 className="text-[17px] font-semibold">{emptyTitle}</h2>
          <p className="text-muted-foreground mt-2 text-sm">{emptyDesc}</p>
        </div>
      )}
    </PageContainer>
  );
}

export default PostCollection;
