import { useCallback, useEffect, useRef, useState } from "react";
import { useStore } from "react-redux";
import postService from "@/services/postService";
import getApiError from "@/utils/getApiError";

const PER_PAGE = 10;
const BATCH = 10;
const MAX_PAGES = 20;

const makeInitial = () => ({
  items: [],
  hasMore: true,
  status: "loading",
  error: null,
});

export default function useScannedPosts(isMatch) {
  const store = useStore();
  const [state, setState] = useState(makeInitial);

  const cursorRef = useRef({ nextPage: 1, done: false });
  const seenRef = useRef(new Set());
  const controllerRef = useRef(null);
  const runRef = useRef(0);
  const loadingRef = useRef(false);

  const scan = useCallback(async () => {
    if (loadingRef.current || cursorRef.current.done) return;
    loadingRef.current = true;
    const runId = runRef.current;

    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;

    setState((prev) => ({ ...prev, status: "loading", error: null }));

    const collected = [];
    try {
      while (collected.length < BATCH && !cursorRef.current.done) {
        const page = cursorRef.current.nextPage;
        const res = await postService.getFeed(
          { page, per_page: PER_PAGE },
          controller.signal,
        );
        if (runId !== runRef.current) return;

        const reduxState = store.getState();
        for (const post of res.data ?? []) {
          if (!seenRef.current.has(post.id) && isMatch(post, reduxState)) {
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
      if (error?.code === "ERR_CANCELED" || runId !== runRef.current) return;
      setState((prev) => ({
        ...prev,
        items: [...prev.items, ...collected],
        status: "failed",
        error: getApiError(error),
      }));
    } finally {
      if (runId === runRef.current) loadingRef.current = false;
    }
  }, [store, isMatch]);

  useEffect(() => {
    runRef.current += 1;
    cursorRef.current = { nextPage: 1, done: false };
    loadingRef.current = false;
    seenRef.current = new Set();

    const reduxState = store.getState();
    const cached = reduxState.feed.items.filter((post) =>
      isMatch(post, reduxState),
    );
    cached.forEach((post) => seenRef.current.add(post.id));

    setState({ ...makeInitial(), items: cached });
    scan();

    return () => {
      runRef.current += 1;
      controllerRef.current?.abort();
      loadingRef.current = false;
    };
  }, [store, isMatch, scan]);

  const loadMore = useCallback(() => {
    if (state.status === "loading" || !state.hasMore) return;
    scan();
  }, [state.status, state.hasMore, scan]);

  return { ...state, loadMore };
}
