import { useEffect, useState } from "react";
import userService from "@/services/userService";

export default function useFollowCounts(userId) {
  const [counts, setCounts] = useState({ followers: null, following: null });

  useEffect(() => {
    if (!userId) return;
    const controller = new AbortController();
    setCounts({ followers: null, following: null });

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
  }, [userId]);

  return counts;
}
