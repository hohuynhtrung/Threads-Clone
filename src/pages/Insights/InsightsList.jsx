import { useMemo, useState } from "react";
import { ListFilter, Search, User } from "lucide-react";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import Post from "@/components/common/Post";
import PostSkeleton from "@/components/common/Post/PostSkeleton";
import { Button } from "@/components/ui/button";
import useInfiniteScroll from "@/hooks/useInfiniteScroll";
import useProfilePosts from "@/pages/Profile/useProfilePosts";
import { SORT_OPTIONS, TYPE_OPTIONS, filterAndSort } from "./constants";
import FilterMenu from "./FilterMenu";

function InsightsList() {
  const { t } = useTranslation();
  const userId = useSelector((state) => state.auth.user?.id);
  const { items, status, hasMore, error, loadMore } = useProfilePosts(userId);

  const [query, setQuery] = useState("");
  const [type, setType] = useState("threads"); // mặc định: Threads
  const [sort, setSort] = useState("latest");

  const posts = useMemo(
    () => filterAndSort(items, { type, sort, query }),
    [items, type, sort, query],
  );

  const sentinelRef = useInfiniteScroll({
    onLoadMore: loadMore,
    disabled: status !== "succeeded" || !hasMore,
  });

  return (
    <div>
      <div className="px-6 pt-1 pb-4">
        <label className="bg-muted/60 focus-within:ring-foreground/15 flex h-13 items-center gap-3 rounded-full px-4 focus-within:ring-2">
          <Search className="text-muted-foreground size-5 shrink-0" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("nav.search")}
            aria-label={t("nav.search")}
            className="placeholder:text-muted-foreground min-w-0 flex-1 bg-transparent text-[15px] outline-none"
          />
        </label>
      </div>

      <div className="bg-muted/50 flex items-center gap-4 px-6 py-4">
        <span className="bg-muted flex size-17 shrink-0 items-center justify-center rounded-2xl">
          <User className="size-7" strokeWidth={1.75} />
        </span>
        <span className="min-w-0">
          <span className="block text-[17px] font-semibold">
            {t("insights.overview")}
          </span>
          <span className="text-muted-foreground block text-[15px]">
            {t("insights.overviewDesc")}
          </span>
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2 px-6 pt-8 pb-4">
        <FilterMenu
          value={type}
          onChange={setType}
          options={TYPE_OPTIONS}
          icon={ListFilter}
        />
        <FilterMenu value={sort} onChange={setSort} options={SORT_OPTIONS} />
      </div>

      <div>
        {posts.map((post) => (
          <Post key={post.id} post={post} />
        ))}

        {items.length > 0 && hasMore && (
          <div ref={sentinelRef} aria-hidden="true" />
        )}

        {status === "loading" &&
          Array.from({ length: posts.length ? 2 : 3 }, (_, i) => (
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

        {status === "succeeded" && posts.length === 0 && (
          <p className="text-muted-foreground px-6 py-10 text-center text-[15px]">
            {t(
              type === "replies" ? "insights.noReplies" : "insights.noThreads",
            )}
          </p>
        )}
      </div>
    </div>
  );
}

export default InsightsList;
