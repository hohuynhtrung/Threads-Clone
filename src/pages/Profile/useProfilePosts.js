import { useCallback, useEffect, useRef, useState } from "react";
import { useStore } from "react-redux";
import postService from "@/services/postService";
import getApiError from "@/utils/getApiError";

const PER_PAGE = 30;
const BATCH = 10;
const PAGES_PER_LOAD = 2;
const MAX_PAGES = 5;

const isMine = (post, userId) => Number(post.user_id) === Number(userId);

const makeInitial = () => ({
  items: [],
  hasMore: true,
  status: "loading",
  error: null,
});

export default function useProfilePosts(userId) {
  const store = useStore();
  const [state, setState] = useState(makeInitial);

  const cursorRef = useRef({ nextPage: 1, done: false });
  const seenRef = useRef(new Set());
  const controllerRef = useRef(null);
  const loadingRef = useRef(false);

  const scan = useCallback(async () => {
    if (loadingRef.current || cursorRef.current.done) return;
    loadingRef.current = true;

    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;

    setState((prev) => ({ ...prev, status: "loading", error: null }));

    const collected = [];
    try {
      let pagesThisLoad = 0;
      while (
        collected.length < BATCH &&
        !cursorRef.current.done &&
        pagesThisLoad < PAGES_PER_LOAD
      ) {
        pagesThisLoad += 1;
        const page = cursorRef.current.nextPage;
        const res = await postService.getFeed(
          { page, per_page: PER_PAGE },
          controller.signal,
        );

        for (const post of res.data ?? []) {
          if (isMine(post, userId) && !seenRef.current.has(post.id)) {
            seenRef.current.add(post.id);
            collected.push(post);
          }
        }

        const p = res.pagination;
        cursorRef.current.nextPage = page + 1;
        if (!p || p.current_page >= p.last_page || page >= MAX_PAGES) {
          cursorRef.current.done = true;
        }
      }

      setState((prev) => ({
        items: [...prev.items, ...collected],
        hasMore: !cursorRef.current.done,
        status: "succeeded",
        error: null,
      }));
    } catch (error) {
      if (error?.code === "ERR_CANCELED") return;
      setState((prev) => ({
        ...prev,
        items: [...prev.items, ...collected],
        status: "failed",
        error: getApiError(error),
      }));
    } finally {
      loadingRef.current = false;
    }
  }, [userId]);

  useEffect(() => {
    if (!userId) return;

    cursorRef.current = { nextPage: 1, done: false };
    loadingRef.current = false;
    seenRef.current = new Set();

    const cached = store
      .getState()
      .feed.items.filter((post) => isMine(post, userId));
    cached.forEach((post) => seenRef.current.add(post.id));

    setState({ ...makeInitial(), items: cached });
    scan();

    return () => {
      controllerRef.current?.abort();
      loadingRef.current = false;
    };
  }, [userId, store, scan]);

  const loadMore = useCallback(() => {
    if (!userId || state.status === "loading" || !state.hasMore) return;
    scan();
  }, [userId, state.status, state.hasMore, scan]);

  return { ...state, loadMore };
}
