import { useEffect, useState } from "react";
import userService from "@/services/userService";

const cache = new Map();

export default function useFollowersCount(userId, followed, enabled) {
  const key = `${userId}:${followed}`;
  const [count, setCount] = useState(() => cache.get(key) ?? null);

  useEffect(() => {
    if (!enabled) return;
    if (cache.has(key)) {
      setCount(cache.get(key));
      return;
    }

    const controller = new AbortController();
    userService
      .getFollowers(userId, { page: 1, per_page: 1 }, controller.signal)
      .then((res) => {
        const total = res.pagination?.total ?? (res.data ?? []).length;
        cache.set(key, total);
        setCount(total);
      })
      .catch(() => {});

    return () => controller.abort();
  }, [userId, key, enabled]);

  return count;
}
