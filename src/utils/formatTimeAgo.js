// t: hàm dịch của i18next, locale: ví dụ "vi" hoặc "en"
export default function formatTimeAgo(dateString, t, locale = "en") {
  const date = new Date(dateString);
  const seconds = Math.max(0, Math.floor((Date.now() - date.getTime()) / 1000));

  if (seconds < 60) return t("time.now");

  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return t("time.m", { count: minutes });

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return t("time.h", { count: hours });

  const days = Math.floor(hours / 24);
  if (days < 7) return t("time.d", { count: days });

  const weeks = Math.floor(days / 7);
  if (weeks < 5) return t("time.w", { count: weeks });

  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}
