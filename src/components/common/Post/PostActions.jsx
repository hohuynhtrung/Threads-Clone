import { Bookmark, Heart, MessageCircle, Repeat2, Send } from "lucide-react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import formatCount from "@/utils/formatCount";

function ActionButton({ icon: Icon, count = 0, label }) {
  const { t } = useTranslation();

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      // Bước 6 sẽ nối API like / comment / repost
      onClick={() => toast.info(t("common.comingSoon"))}
      className="text-muted-foreground hover:bg-accent/60 flex h-8 items-center gap-1.5 rounded-full px-2 text-[13px] transition-colors"
    >
      <Icon className="size-[18px]" strokeWidth={1.75} />
      {count > 0 && <span>{formatCount(count)}</span>}
    </button>
  );
}

function PostActions({ post }) {
  const { t } = useTranslation();

  return (
    <div className="mt-1 -ml-2 flex items-center">
      <ActionButton
        icon={Heart}
        count={post.likes_count}
        label={t("post.like")}
      />
      <ActionButton
        icon={MessageCircle}
        count={post.replies_count}
        label={t("post.comment")}
      />
      <ActionButton
        icon={Repeat2}
        count={post.reposts_and_quotes_count}
        label={t("post.repost")}
      />
      <ActionButton icon={Send} label={t("post.share")} />
      <ActionButton icon={Bookmark} label={t("post.save")} />
    </div>
  );
}

export default PostActions;
