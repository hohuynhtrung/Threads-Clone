const PER_PAGE = 10;

// Gộp một trang mới vào danh sách, loại bài trùng id
export default function mergePage(prev, res) {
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
