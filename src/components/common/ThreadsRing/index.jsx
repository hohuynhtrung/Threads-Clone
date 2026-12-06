import { useId } from "react";
import { cn } from "@/lib/utils";

const TEXT = "THREADS ".repeat(10);

function ThreadsRing({ className }) {
  const id = useId();
  const pathId = `ring-${id.replace(/:/g, "")}`;
  const d =
    "M300,180 C380,60 520,60 520,180 C520,300 380,300 300,180 C220,60 80,60 80,180 C80,300 220,300 300,180 Z";

  return (
    <svg
      viewBox="0 0 600 360"
      aria-hidden="true"
      className={cn("text-foreground overflow-visible", className)}
    >
      <path
        id={pathId}
        d={d}
        fill="none"
        stroke="currentColor"
        strokeWidth="72"
        strokeLinejoin="round"
      />
      <text
        dy="0.35em"
        fill="var(--background)"
        fontSize="38"
        fontWeight="800"
        letterSpacing="3"
        fontFamily="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
      >
        <textPath href={`#${pathId}`}>{TEXT}</textPath>
      </text>
    </svg>
  );
}

export default ThreadsRing;
