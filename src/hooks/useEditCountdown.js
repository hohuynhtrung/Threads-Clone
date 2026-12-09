import { useCallback, useEffect, useState } from "react";
import { EDIT_WINDOW_MS } from "@/constants/post";

const pad = (n) => String(n).padStart(2, "0");

// active = true (menu đang mở) thì mới đếm từng giây
export default function useEditCountdown(createdAt, active) {
  const deadline = new Date(createdAt).getTime() + EDIT_WINDOW_MS;
  const [now, setNow] = useState(() => Date.now());

  const refresh = useCallback(() => setNow(Date.now()), []);

  useEffect(() => {
    if (!active) return;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [active]);

  const remaining = Math.max(deadline - now, 0);
  const seconds = Math.ceil(remaining / 1000);

  return {
    canEdit: remaining > 0,
    label: `${pad(Math.floor(seconds / 60))}:${pad(seconds % 60)}`,
    refresh,
  };
}
