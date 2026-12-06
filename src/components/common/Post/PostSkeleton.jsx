import { Skeleton } from "@/components/ui/skeleton";

function PostSkeleton() {
  return (
    <div className="flex gap-3 border-b px-5 py-4">
      <Skeleton className="size-9 shrink-0 rounded-full" />
      <div className="flex-1 space-y-2.5">
        <Skeleton className="h-4 w-1/3" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-4/5" />
        <Skeleton className="mt-3 h-40 w-full rounded-xl" />
      </div>
    </div>
  );
}

export default PostSkeleton;
