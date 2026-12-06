import { User } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

function UserAvatar({ user, className }) {
  return (
    <Avatar className={cn("size-9", className)}>
      <AvatarImage src={user?.avatar_url || undefined} alt={user?.username} />
      <AvatarFallback className="bg-muted text-muted-foreground">
        <User className="size-1/2" />
      </AvatarFallback>
    </Avatar>
  );
}

export default UserAvatar;
