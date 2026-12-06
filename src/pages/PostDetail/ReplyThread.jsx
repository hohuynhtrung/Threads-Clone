import { useCallback, useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import Post from "@/components/common/Post";
import UserAvatar from "@/components/common/UserAvatar";
import { cn } from "@/lib/utils";
import postService from "@/services/postService";
import mergePage from "@/utils/mergePage";

const PER_PAGE = 10;
// Số reply con hiện sẵn ở reply cấp 1. Đặt 0 để chỉ tải khi bấm "Hiện phản hồi"
const PREVIEW_COUNT = 1;

const INITIAL = {
  items: [],
  page: 0,
  hasMore: true,
  status: "idle",
  error: null,
};

function AvatarStack({ users }) {
  if (!users.length) return null;
  return (
    <div className="flex -space-x-1.5">
      {users.map((user) => (
        <UserAvatar
          key={user.id}
          user={user}
          className="ring-card size-5 ring-2"
        />
      ))}
    </div>
  );
}

// connector: đường nối từ reply cha. none | mid (còn anh em phía dưới) | last
function ReplyThread({ post, authorId, depth = 0, connector = "none" }) {
  const { t } = useTranslation();
  const [state, setState] = useState(INITIAL);
  const [expanded, setExpanded] = useState(false);

  // Chỉ reply cấp 1 có bản xem trước; cấp sâu hơn chỉ tải khi bấm
  const previewCount = depth === 0 ? PREVIEW_COUNT : 0;
  const hasReplies = (post.replies_count ?? 0) > 0;

  const load = useCallback(
    async (pageNum, signal) => {
      setState((prev) => ({ ...prev, status: "loading", error: null }));
      try {
        const res = await postService.getReplies(
          post.id,
          { page: pageNum, per_page: PER_PAGE },
          signal,
        );
        setState((prev) => mergePage(prev, res));
      } catch (error) {
        if (error?.code === "ERR_CANCELED") return;
        setState((prev) => ({ ...prev, status: "failed" }));
      }
    },
    [post.id],
  );

  // Tải sẵn trang đầu để hiện reply con xem trước
  useEffect(() => {
    if (!previewCount || !hasReplies) return;
    const controller = new AbortController();
    load(1, controller.signal);
    return () => controller.abort();
  }, [previewCount, hasReplies, load]);

  const visible = expanded ? state.items : state.items.slice(0, previewCount);
  const remaining = Math.max((post.replies_count ?? 0) - visible.length, 0);
  const isLoading = state.status === "loading";

  const showButton =
    !isLoading &&
    (expanded ? (state.page > 0 ? state.hasMore : hasReplies) : remaining > 0);

  const hasBelow = visible.length > 0 || isLoading || showButton;

  const handleShow = () => {
    if (!expanded) {
      setExpanded(true);
      if (state.page === 0) load(1); // chưa tải gì (reply cấp sâu) hoặc lần đầu bị lỗi
      return;
    }
    load(state.page + 1);
  };

  const stackUsers = [
    ...new Map(state.items.map((item) => [item.user.id, item.user])).values(),
  ].slice(0, 3);

  return (
    <div className={cn("relative", depth === 0 && "border-b")}>
      {/* Đường cong nối từ avatar cha xuống avatar con (cao 26px = py-2.5 + nửa avatar size-8) */}
      {connector !== "none" && (
        <>
          <span className="border-border absolute top-0 -left-3.25 h-6.5 w-7.5 rounded-bl-xl border-b-2 border-l-2" />
          {connector === "mid" && (
            <span className="bg-border absolute top-6.5 bottom-0 -left-3.25 w-0.5" />
          )}
        </>
      )}

      <Post
        post={post}
        authorId={authorId}
        bordered={false}
        nested={depth > 0}
        hasChildren={depth === 0 && hasBelow}
      />

      {hasBelow && (
        // 52px = bề rộng avatar cha (40px) + khoảng cách (12px): con thụt vào thẳng hàng với nội dung cha
        <div className={cn(depth === 0 && "ml-13")}>
          {visible.map((child, index) => (
            <ReplyThread
              key={child.id}
              post={child}
              authorId={authorId}
              depth={depth + 1}
              connector={
                depth === 0
                  ? index < visible.length - 1 || showButton
                    ? "mid"
                    : "last"
                  : "none"
              }
            />
          ))}

          {isLoading && (
            <div className="text-muted-foreground flex items-center px-5 py-3">
              <Loader2 className="size-4 animate-spin" />
            </div>
          )}

          {showButton && (
            <button
              type="button"
              onClick={handleShow}
              className="text-muted-foreground hover:text-foreground flex items-center gap-2.5 px-5 py-3 text-[15px]"
            >
              <AvatarStack users={stackUsers} />
              {expanded
                ? t("postDetail.showMoreReplies")
                : t("postDetail.showReplies")}
              {state.status === "failed" && (
                <span className="text-destructive text-sm">
                  · {t("feed.retry")}
                </span>
              )}
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default ReplyThread;
