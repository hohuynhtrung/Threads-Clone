import { useMemo, useRef, useState } from "react";
import { Search } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import useInfiniteScroll from "@/hooks/useInfiniteScroll";
import FollowListItem from "./FollowListItem";

function RowSkeleton() {
  return (
    <div className="flex items-center gap-3 px-6 py-3">
      <Skeleton className="size-12 rounded-full" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-4 w-1/3" />
        <Skeleton className="h-4 w-1/2" />
      </div>
      <Skeleton className="h-9 w-24 rounded-xl" />
    </div>
  );
}

function FollowList({ list, variant, scrollRef, onNavigate }) {
  const { t } = useTranslation();
  const [query, setQuery] = useState("");
  const { items, status, hasMore, error, loadMore } = list;

  const sentinelRef = useInfiniteScroll({
    onLoadMore: loadMore,
    disabled: status !== "succeeded" || !hasMore,
    rootRef: scrollRef,
  });

  const keyword = query.trim().toLowerCase();
  const filtered = useMemo(
    () =>
      keyword
        ? items.filter(
            (user) =>
              user.username?.toLowerCase().includes(keyword) ||
              user.name?.toLowerCase().includes(keyword),
          )
        : items,
    [items, keyword],
  );

  return (
    <div>
      <div className="px-6 pt-5 pb-2">
        <label className="bg-muted/60 focus-within:ring-foreground/15 flex h-12 items-center gap-3 rounded-full px-4 focus-within:ring-2">
          <Search className="text-muted-foreground size-5 shrink-0" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("Search")}
            aria-label={t("Search")}
            className="placeholder:text-muted-foreground min-w-0 flex-1 bg-transparent text-[15px] outline-none"
          />
        </label>
      </div>

      {filtered.map((user) => (
        <FollowListItem
          key={user.id}
          user={user}
          variant={variant}
          onNavigate={onNavigate}
        />
      ))}

      {items.length > 0 && <div ref={sentinelRef} aria-hidden="true" />}

      {(status === "idle" || status === "loading") &&
        Array.from({ length: items.length ? 1 : 4 }, (_, i) => (
          <RowSkeleton key={i} />
        ))}

      {status === "failed" && (
        <div className="flex flex-col items-center gap-3 px-6 py-10 text-center">
          <p className="text-muted-foreground text-sm">
            {error?.message || t("profile.listError")}
          </p>
          <Button variant="outline" onClick={loadMore} className="rounded-xl">
            {t("feed.retry")}
          </Button>
        </div>
      )}

      {status === "succeeded" && items.length === 0 && (
        <p className="text-muted-foreground px-6 py-12 text-center text-sm">
          {variant === "followers"
            ? t("profile.noFollowersList")
            : t("profile.noFollowingList")}
        </p>
      )}

      {status === "succeeded" && items.length > 0 && filtered.length === 0 && (
        <p className="text-muted-foreground px-6 py-12 text-center text-sm">
          {t("profile.noResults")}
        </p>
      )}
    </div>
  );
}

export default FollowList;
