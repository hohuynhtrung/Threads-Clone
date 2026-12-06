import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import Post from "@/components/common/Post";
import PostSkeleton from "@/components/common/Post/PostSkeleton";
import PageContainer from "@/components/common/PageContainer";
import { Button } from "@/components/ui/button";
import useInfiniteScroll from "@/hooks/useInfiniteScroll";
import { fetchFeed } from "@/store/slices/feedSlice";
import Composer from "./Composer";
import FeedActions from "./FeedActions";

function Home() {
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const { items, page, hasMore, status, error } = useSelector(
    (state) => state.feed,
  );

  const isLoading = status === "loading";
  const isInitialLoading = isLoading && items.length === 0;

  useEffect(() => {
    if (status === "idle") dispatch(fetchFeed({ page: 1 }));
  }, [status, dispatch]);

  const loadNext = () => dispatch(fetchFeed({ page: page + 1 }));

  const sentinelRef = useInfiniteScroll({
    onLoadMore: loadNext,
    disabled: status !== "succeeded" || !hasMore,
  });

  return (
    <PageContainer title={t("nav.forYou")} actions={<FeedActions />}>
      {isAuthenticated && <Composer />}

      {isInitialLoading &&
        Array.from({ length: 5 }, (_, i) => <PostSkeleton key={i} />)}

      {items.map((post) => (
        <Post key={post.id} post={post} />
      ))}

      {items.length > 0 && <div ref={sentinelRef} aria-hidden="true" />}

      {isLoading && items.length > 0 && (
        <>
          <PostSkeleton />
          <PostSkeleton />
        </>
      )}

      {status === "failed" && (
        <div className="flex flex-col items-center gap-3 px-6 py-10 text-center">
          <p className="text-muted-foreground text-sm">
            {error?.message || t("feed.error")}
          </p>
          <Button variant="outline" onClick={loadNext} className="rounded-xl">
            {t("feed.retry")}
          </Button>
        </div>
      )}

      {status === "succeeded" && items.length === 0 && (
        <p className="text-muted-foreground px-6 py-16 text-center text-sm">
          {t("feed.empty")}
        </p>
      )}

      {status === "succeeded" && !hasMore && items.length > 0 && (
        <p className="text-muted-foreground px-6 py-8 text-center text-sm">
          {t("feed.end")}
        </p>
      )}
    </PageContainer>
  );
}

export default Home;
