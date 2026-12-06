import { useCallback, useEffect, useMemo, useState } from "react";
import { useSelector } from "react-redux";
import postService from "@/services/postService";

const MAX_PAGES = 5;
const PER_PAGE = 10;

const sameName = (a, b) => !!a && !!b && a.toLowerCase() === b.toLowerCase();

// Tìm user trong danh sách bài viết (tác giả bài và tác giả bài gốc của bài trích dẫn)
function findUser(posts, username) {
  for (const post of posts) {
    if (sameName(post.user?.username, username)) return post.user;
    if (sameName(post.original_post?.user?.username, username)) {
      return post.original_post.user;
    }
  }
  return null;
}

export default function usePublicProfile(username, enabled) {
  const feedItems = useSelector((state) => state.feed.items);
  const cached = useMemo(
    () => (enabled ? findUser(feedItems, username) : null),
    [enabled, feedItems, username],
  );
  const hasCached = !!cached;

  const [fetched, setFetched] = useState(null);
  const [status, setStatus] = useState("loading"); // loading | succeeded | notFound | failed
  const [retry, setRetry] = useState(0);

  // Chưa có trong Redux thì quét dần các trang feed
  useEffect(() => {
    if (!enabled || hasCached) return;
    let canceled = false;
    const controller = new AbortController();

    (async () => {
      try {
        for (let page = 1; page <= MAX_PAGES; page += 1) {
          const res = await postService.getFeed(
            { page, per_page: PER_PAGE },
            controller.signal,
          );
          const found = findUser(res.data ?? [], username);
          if (found) {
            if (!canceled) {
              setFetched(found);
              setStatus("succeeded");
            }
            return;
          }
          const p = res.pagination;
          if (!p || p.current_page >= p.last_page) break;
        }
        if (!canceled) setStatus("notFound");
      } catch (error) {
        if (canceled || error?.code === "ERR_CANCELED") return;
        setStatus("failed");
      }
    })();

    return () => {
      canceled = true;
      controller.abort();
    };
  }, [username, enabled, hasCached, retry]);

  const reload = useCallback(() => {
    setStatus("loading");
    setRetry((n) => n + 1);
  }, []);

  return {
    user: cached ?? fetched,
    status: hasCached ? "succeeded" : status,
    reload,
  };
}
