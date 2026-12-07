import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import Post from "@/components/common/Post";
import PostSkeleton from "@/components/common/Post/PostSkeleton";
import { Button } from "@/components/ui/button";
import useInfiniteScroll from "@/hooks/useInfiniteScroll";
import postService from "@/services/postService";
import useUserList from "./useUserList";

const withZeroCounts = (post) => ({
  ...post,
  likes_count: 0,
  replies_count: 0,
  reposts_and_quotes_count: 0,
});

function RepostItem({ item }) {
  const original = item.original_post;
  const originalId = original?.id;
  const isQuote = item.is_quote;
  const [full, setFull] = useState(null);

  useEffect(() => {
    if (!originalId || isQuote) return;
    const controller = new AbortController();

    postService
      .getPost(originalId, controller.signal)
      .then((res) => setFull(res.data))
      .catch(() => {});

    return () => controller.abort();
  }, [originalId, isQuote]);

  if (isQuote) return <Post post={item} />;

  if (!original) return null;

  return <Post post={full ?? withZeroCounts(original)} />;
}

function ProfileReposts({ userId }) {
  const { t } = useTranslation();
  const { items, status, hasMore, error, loadMore } = useUserList(
    postService.getUserReposts,
    userId,
  );

  const sentinelRef = useInfiniteScroll({
    onLoadMore: loadMore,
    disabled: status !== "succeeded" || !hasMore,
  });

  return (
    <div>
      {items.map((item) => (
        <RepostItem key={item.id} item={item} />
      ))}

      {items.length > 0 && <div ref={sentinelRef} aria-hidden="true" />}

      {(status === "idle" || status === "loading") &&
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
          {t("profile.noReposts")}
        </p>
      )}
    </div>
  );
}

export default ProfileReposts;
