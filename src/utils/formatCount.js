const formatter = new Intl.NumberFormat("en", {
  notation: "compact",
  maximumFractionDigits: 1,
});

export default function formatCount(value) {
  return formatter.format(value ?? 0);
}
