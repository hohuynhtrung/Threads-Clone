import { useState } from "react";
import {
  Bookmark,
  Heart,
  MessageCircle,
  Quote,
  Repeat2,
  Send,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ROUTES } from "@/constants/routes";
import useRequireAuth from "@/hooks/useRequireAuth";
import usePostInteractions from "@/hooks/usePostInteractions";
import { cn } from "@/lib/utils";
import { openQuotePost } from "@/store/slices/uiSlice";
import formatCount from "@/utils/formatCount";

function ActionButton({
  icon: Icon,
  count = 0,
  label,
  active = false,
  activeClass,
  ...props
}) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={active}
      title={label}
      className={cn(
        "hover:bg-accent/60 flex h-8 items-center gap-1.5 rounded-full px-2 text-[13px] transition-colors",
        active ? activeClass : "text-muted-foreground",
      )}
      {...props}
    >
      <Icon
        className="size-4.5"
        strokeWidth={active ? 2.25 : 1.75}
        fill={
          active && /red|foreground/.test(activeClass ?? "")
            ? "currentColor"
            : "none"
        }
      />
      {count > 0 && <span>{formatCount(count)}</span>}
    </button>
  );
}

function PostActions({ post }) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const requireAuth = useRequireAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const {
    isLiked,
    likesCount,
    isReposted,
    repostsCount,
    isSaved,
    like,
    repost,
    save,
  } = usePostInteractions(post);
  const comingSoon = () => toast.info(t("common.comingSoon"));

  const handleMenuChange = (open) => {
    if (open) requireAuth(() => setMenuOpen(true));
    else setMenuOpen(false);
  };

  return (
    <div className="mt-1 -ml-2 flex items-center">
      <ActionButton
        icon={Heart}
        count={likesCount}
        label={t("post.like")}
        active={isLiked}
        activeClass="text-red-500"
        onClick={like}
      />
      <ActionButton
        icon={MessageCircle}
        count={post.replies_count}
        label={t("post.comment")}
        onClick={() => navigate(ROUTES.postDetail(post.user.username, post.id))}
      />

      <DropdownMenu open={menuOpen} onOpenChange={handleMenuChange}>
        <DropdownMenuTrigger asChild>
          <ActionButton
            icon={Repeat2}
            count={repostsCount}
            label={t("post.repost")}
            active={isReposted}
            activeClass="text-emerald-500"
          />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-48">
          <DropdownMenuItem onClick={repost} className="justify-between">
            {isReposted ? t("post.removeRepost") : t("post.repost")}
            <Repeat2 className="size-4" />
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => dispatch(openQuotePost(post))}
            className="justify-between"
          >
            {t("post.quote")}
            <Quote className="size-4" />
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <ActionButton icon={Send} label={t("post.share")} onClick={comingSoon} />
      <ActionButton
        icon={Bookmark}
        label={isSaved ? t("post.unsave") : t("post.save")}
        active={isSaved}
        activeClass="text-foreground"
        onClick={save}
      />
    </div>
  );
}

export default PostActions;
