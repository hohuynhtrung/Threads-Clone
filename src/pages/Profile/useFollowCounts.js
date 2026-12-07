import { useEffect, useState } from "react";
import userService from "@/services/userService";

const EMPTY = { followers: null, following: null };

export default function useFollowCounts(userId, refreshKey) {
  const [counts, setCounts] = useState(EMPTY);

  useEffect(() => {
    setCounts(EMPTY);
  }, [userId]);

  useEffect(() => {
    if (!userId) return;
    const controller = new AbortController();
    const params = { page: 1, per_page: 1 };

    const read = (promise, key) =>
      promise
        .then((res) =>
          setCounts((prev) => ({
            ...prev,
            [key]: res.pagination?.total ?? (res.data ?? []).length,
          })),
        )
        .catch(() => {});

    read(
      userService.getFollowers(userId, params, controller.signal),
      "followers",
    );
    read(
      userService.getFollowings(userId, params, controller.signal),
      "following",
    );

    return () => controller.abort();
  }, [userId, refreshKey]);

  return counts;
}
