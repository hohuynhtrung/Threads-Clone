export const COLUMN_KEYS = [
  "home",
  "search",
  "activity",
  "profile",
  "insights",
];

export const ADDABLE_COLUMNS = [
  { key: "search", labelKey: "Search" },
  { key: "activity", labelKey: "Activity" },
  { key: "profile", labelKey: "Profile" },
  { key: "insights", labelKey: "Insights" },
];

export const getColumnKeys = (items = []) => [
  "home",
  ...items.filter(
    (key, index) =>
      key !== "home" &&
      COLUMN_KEYS.includes(key) &&
      items.indexOf(key) === index,
  ),
];
