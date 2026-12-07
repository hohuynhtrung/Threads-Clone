import { useCallback, useEffect, useRef, useState } from "react";
import getApiError from "@/utils/getApiError";
import mergePage from "@/utils/mergePage";

const PER_PAGE = 20;

const makeInitial = () => ({
  items: [],
  page: 0,
  total: null,
  hasMore: true,
  status: "idle",
  error: null,
});

export default function useUserList(fetcher, userId, enabled = true) {
  const [state, setState] = useState(makeInitial);
  const controllerRef = useRef(null);
  const loadingRef = useRef(false);

  const fetchPage = useCallback(
    (page) => {
      if (loadingRef.current) return;
      loadingRef.current = true;

      controllerRef.current?.abort();
      const controller = new AbortController();
      controllerRef.current = controller;

      setState((prev) => ({ ...prev, status: "loading", error: null }));

      fetcher(userId, { page, per_page: PER_PAGE }, controller.signal)
        .then((res) =>
          setState((prev) => ({
            ...mergePage(prev, res),
            total: res.pagination?.total ?? prev.total,
          })),
        )
        .catch((error) => {
          if (error?.code === "ERR_CANCELED") return;
          setState((prev) => ({
            ...prev,
            status: "failed",
            error: getApiError(error),
          }));
        })
        .finally(() => {
          if (controllerRef.current === controller) loadingRef.current = false;
        });
    },
    [fetcher, userId],
  );

  useEffect(() => {
    if (!userId || !enabled) return;
    loadingRef.current = false;
    setState(makeInitial());
    fetchPage(1);

    return () => {
      controllerRef.current?.abort();
      loadingRef.current = false;
    };
  }, [userId, enabled, fetchPage]);

  const loadMore = useCallback(() => {
    if (state.status === "loading" || !state.hasMore) return;
    fetchPage(state.page + 1);
  }, [state.status, state.hasMore, state.page, fetchPage]);

  return { ...state, loadMore };
}
