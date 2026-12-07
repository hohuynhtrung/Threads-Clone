import { Button } from "@/components/ui/button";
import useFollow from "@/hooks/useFollow";
import { cn } from "@/lib/utils";

function FollowButton({
  user,
  defaultFollowed,
  followLabel,
  followingLabel,
  outlineAlways = false,
  className,
}) {
  const { isFollowed, isMe, toggle } = useFollow(user, defaultFollowed);
  if (isMe) return null;

  return (
    <Button
      type="button"
      variant={isFollowed || outlineAlways ? "outline" : "default"}
      onClick={toggle}
      className={cn(
        "rounded-xl font-semibold",
        isFollowed && "text-muted-foreground",
        className,
      )}
    >
      {isFollowed ? followingLabel : followLabel}
    </Button>
  );
}

export default FollowButton;
