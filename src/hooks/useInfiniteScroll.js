import { useContext, useEffect, useRef } from "react";
import { ColumnContext } from "@/providers/ColumnProvider/ColumnContext";

export default function useInfiniteScroll({
  onLoadMore,
  disabled = false,
  rootRef,
}) {
  const column = useContext(ColumnContext);
  const root = rootRef ?? column?.scrollRef;
  const sentinelRef = useRef(null);
  const callbackRef = useRef(onLoadMore);

  useEffect(() => {
    callbackRef.current = onLoadMore;
  });

  useEffect(() => {
    const node = sentinelRef.current;
    if (!node || disabled) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) callbackRef.current();
      },
      {
        root: root?.current ?? null,
        rootMargin: "400px",
      },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [disabled, root]);

  return sentinelRef;
}
