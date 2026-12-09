import { useEffect, useState } from "react";
import useDebounce from "@/hooks/useDebounce";
import searchService from "@/services/searchService";
import normalizeSearch from "@/utils/normalizeSearch";

const MIN_CHARS = 2; // server yêu cầu q tối thiểu 2 ký tự
const INITIAL = { topics: [], users: [], status: "idle" }; // idle | loading | succeeded | failed

export default function useSearch(
  query,
  { topics = 4, users = 3, delay = 300 } = {},
) {
  const debounced = useDebounce(query.trim(), delay);
  const enabled = debounced.length >= MIN_CHARS;
  const [state, setState] = useState(INITIAL);

  useEffect(() => {
    if (!enabled) {
      setState(INITIAL);
      return;
    }

    const controller = new AbortController();
    // Giữ kết quả cũ trong lúc tải để danh sách không nhấp nháy
    setState((prev) => ({ ...prev, status: "loading" }));

    searchService
      .search(
        {
          q: debounced,
          page: 1,
          per_page_topics: topics,
          per_page_users: users,
        },
        controller.signal,
      )
      .then((res) => setState({ ...normalizeSearch(res), status: "succeeded" }))
      .catch((error) => {
        if (error?.code === "ERR_CANCELED") return;
        setState({ ...INITIAL, status: "failed" });
      });

    return () => controller.abort();
  }, [debounced, enabled, topics, users]);

  return state;
}
