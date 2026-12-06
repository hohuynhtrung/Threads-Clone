import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import Post from "@/components/common/Post";
import PostSkeleton from "@/components/common/Post/PostSkeleton";
import { Button } from "@/components/ui/button";
import useInfiniteScroll from "@/hooks/useInfiniteScroll";

function ProfilePosts({ posts }) {
  const { t } = useTranslation();
  const { items, status, hasMore, error, loadMore } = posts;

  const sentinelRef = useInfiniteScroll({
    onLoadMore: loadMore,
    disabled: status !== "succeeded" || !hasMore,
  });

  const sorted = useMemo(
    () =>
      [...items].sort(
        (a, b) => new Date(b.created_at) - new Date(a.created_at),
      ),
    [items],
  );
  return (
    <div>
      {sorted.map((post) => (
        <Post key={post.id} post={post} />
      ))}

      {items.length > 0 && <div ref={sentinelRef} aria-hidden="true" />}

      {status === "loading" &&
        Array.from({ length: items.length ? 2 : 3 }, (_, i) => (
          <PostSkeleton key={i} />
        ))}

      {status === "failed" && (
        <div className="flex flex-col items-center gap-3 px-6 py-10 text-center">
          <p className="text-muted-foreground text-sm">
            {error?.message || t("profile.postsError")}
          </p>
          <Button variant="outline" onClick={loadMore} className="rounded-xl">
            {t("feed.retry")}
          </Button>
        </div>
      )}

      {status === "succeeded" && items.length === 0 && (
        <p className="text-muted-foreground px-6 py-16 text-center text-sm">
          {t("profile.noPosts")}
        </p>
      )}
    </div>
  );
}

export default ProfilePosts;
