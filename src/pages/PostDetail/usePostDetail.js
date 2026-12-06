import { useCallback, useEffect, useState } from "react";
import postService from "@/services/postService";
import getApiError from "@/utils/getApiError";

const PER_PAGE = 10;

const INITIAL_REPLIES = {
  items: [],
  page: 0, // trang đã tải xong gần nhất
  hasMore: true,
  status: "loading", // loading | succeeded | failed
  error: null,
};

const isCanceled = (error) => error?.code === "ERR_CANCELED";

// Gộp một trang mới vào danh sách, loại bài trùng id
function mergePage(prev, res) {
  const incoming = res.data ?? [];
  const existingIds = new Set(prev.items.map((item) => item.id));
  const pagination = res.pagination;

  return {
    items: [
      ...prev.items,
      ...incoming.filter((item) => !existingIds.has(item.id)),
    ],
    page: pagination?.current_page ?? prev.page + 1,
    hasMore: pagination
      ? pagination.current_page < pagination.last_page
      : incoming.length >= PER_PAGE,
    status: "succeeded",
    error: null,
  };
}

export default function usePostDetail(postId) {
  const [post, setPost] = useState(null);
  const [postStatus, setPostStatus] = useState("loading"); // loading | succeeded | notFound | failed
  const [postRetry, setPostRetry] = useState(0);
  const [replies, setReplies] = useState(INITIAL_REPLIES);

  // Bài viết chính
  useEffect(() => {
    const controller = new AbortController();

    postService
      .getPost(postId, controller.signal)
      .then((res) => {
        setPost(res.data);
        setPostStatus("succeeded");
      })
      .catch((error) => {
        if (isCanceled(error)) return;
        setPostStatus(error.response?.status === 404 ? "notFound" : "failed");
      });

    return () => controller.abort();
  }, [postId, postRetry]);

  // Trang reply đầu tiên (chạy song song với bài viết chính)
  useEffect(() => {
    const controller = new AbortController();

    postService
      .getReplies(postId, { page: 1, per_page: PER_PAGE }, controller.signal)
      .then((res) => setReplies((prev) => mergePage(prev, res)))
      .catch((error) => {
        if (isCanceled(error)) return;
        setReplies((prev) => ({
          ...prev,
          status: "failed",
          error: getApiError(error),
        }));
      });

    return () => controller.abort();
  }, [postId]);

  // Tải trang kế tiếp, cũng dùng để "Thử lại" khi trang đầu bị lỗi (page = 0 -> tải trang 1)
  const loadMoreReplies = useCallback(() => {
    if (replies.status === "loading" || !replies.hasMore) return;

    setReplies((prev) => ({ ...prev, status: "loading", error: null }));
    postService
      .getReplies(postId, { page: replies.page + 1, per_page: PER_PAGE })
      .then((res) => setReplies((prev) => mergePage(prev, res)))
      .catch((error) =>
        setReplies((prev) => ({
          ...prev,
          status: "failed",
          error: getApiError(error),
        })),
      );
  }, [postId, replies.status, replies.hasMore, replies.page]);

  const retryPost = useCallback(() => {
    setPostStatus("loading");
    setPostRetry((n) => n + 1);
  }, []);

  // Reply vừa gửi: chèn lên đầu danh sách và tăng bộ đếm
  const addReply = useCallback((reply) => {
    setReplies((prev) =>
      prev.items.some((item) => item.id === reply.id)
        ? prev
        : { ...prev, items: [reply, ...prev.items] },
    );
    setPost((prev) =>
      prev ? { ...prev, replies_count: (prev.replies_count ?? 0) + 1 } : prev,
    );
  }, []);

  return { post, postStatus, retryPost, replies, loadMoreReplies, addReply };
}
