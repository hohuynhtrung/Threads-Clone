export const TYPE_OPTIONS = [
  { value: "all", labelKey: "insights.type.all" },
  { value: "threads", labelKey: "insights.type.threads" },
  { value: "replies", labelKey: "insights.type.replies" },
];

export const SORT_OPTIONS = [
  { value: "latest", labelKey: "insights.sort.latest" },
  { value: "views", labelKey: "insights.sort.views" },
  { value: "likes", labelKey: "insights.sort.likes" },
  { value: "replies", labelKey: "insights.sort.replies" },
];

const byDate = (a, b) => new Date(b.created_at) - new Date(a.created_at);

const SORTERS = {
  latest: byDate,
  views: (a, b) => (b.views_count ?? 0) - (a.views_count ?? 0) || byDate(a, b),
  likes: (a, b) => (b.likes_count ?? 0) - (a.likes_count ?? 0) || byDate(a, b),
  replies: (a, b) =>
    (b.replies_count ?? 0) - (a.replies_count ?? 0) || byDate(a, b),
};

export function filterAndSort(items, { type, sort, query }) {
  const keyword = query.trim().toLowerCase();

  return items
    .filter((post) => {
      if (type === "threads" && post.parent_id) return false;
      if (type === "replies" && !post.parent_id) return false;
      return !keyword || (post.content ?? "").toLowerCase().includes(keyword);
    })
    .sort(SORTERS[sort]);
}
