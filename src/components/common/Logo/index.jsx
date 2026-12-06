import { Link } from "react-router-dom";
import { AtSign } from "lucide-react";
import { ROUTES } from "@/constants/routes";
import { cn } from "@/lib/utils";

function Logo({ className, withText = false }) {
  return (
    <Link
      to={ROUTES.HOME}
      aria-label="Threads"
      className={cn("inline-flex items-center gap-1", className)}
    >
      <AtSign className="size-9" strokeWidth={2.5} />
      {withText && (
        <span className="text-[28px] leading-none font-extrabold tracking-tight italic">
          threads
        </span>
      )}
    </Link>
  );
}

export default Logo;
