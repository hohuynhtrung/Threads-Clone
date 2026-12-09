export default function normalizeColumns(body) {
  const data = body?.data;
  const list = Array.isArray(data) ? data : data?.columns;
  if (!Array.isArray(list)) return null;

  return list
    .map((item) =>
      typeof item === "string" ? item : (item?.key ?? item?.name ?? item?.type),
    )
    .filter(Boolean);
}
