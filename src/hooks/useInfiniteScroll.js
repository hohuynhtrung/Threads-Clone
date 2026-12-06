import { useEffect, useRef } from "react";

export default function useInfiniteScroll({
  onLoadMore,
  disabled = false,
  rootRef,
}) {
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
        root: rootRef?.current ?? null,
        rootMargin: "400px",
      },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [disabled, rootRef]);

  return sentinelRef;
}
