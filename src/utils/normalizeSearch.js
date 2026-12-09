const pickList = (value) => {
  if (Array.isArray(value)) return value;
  if (Array.isArray(value?.data)) return value.data;
  return [];
};

// Trả về { topics: [{ id, name }], users: [user] }
export default function normalizeSearch(body) {
  const data = body?.data ?? body ?? {};

  const topics = pickList(data.topics)
    .map((item, index) => {
      const name =
        typeof item === "string"
          ? item
          : (item?.name ?? item?.title ?? item?.keyword ?? item?.topic);
      return name ? { id: item?.id ?? `${name}-${index}`, name } : null;
    })
    .filter(Boolean);

  return { topics, users: pickList(data.users) };
}
