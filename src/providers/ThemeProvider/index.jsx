import { useCallback, useEffect, useMemo, useState } from "react";
import { STORAGE_KEYS } from "@/constants/storage";
import { ThemeContext } from "./ThemeContext";

const MEDIA_QUERY = "(prefers-color-scheme: dark)";
const VALID_THEMES = ["light", "dark", "system"];

const getSystemTheme = () =>
  window.matchMedia(MEDIA_QUERY).matches ? "dark" : "light";

const getStoredTheme = (storageKey, fallback) => {
  try {
    const stored = localStorage.getItem(storageKey);
    return VALID_THEMES.includes(stored) ? stored : fallback;
  } catch {
    return fallback;
  }
};

export function ThemeProvider({
  children,
  defaultTheme = "system",
  storageKey = STORAGE_KEYS.THEME,
}) {
  const [theme, setThemeState] = useState(() =>
    getStoredTheme(storageKey, defaultTheme),
  );
  const [systemTheme, setSystemTheme] = useState(getSystemTheme);

  const resolvedTheme = theme === "system" ? systemTheme : theme;

  useEffect(() => {
    const mediaQuery = window.matchMedia(MEDIA_QUERY);
    const handleChange = (e) => setSystemTheme(e.matches ? "dark" : "light");

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("light", "dark");
    root.classList.add(resolvedTheme);
    root.style.colorScheme = resolvedTheme;
  }, [resolvedTheme]);

  const setTheme = useCallback(
    (newTheme) => {
      setThemeState(newTheme);
      try {
        localStorage.setItem(storageKey, newTheme);
      } catch {}
    },
    [storageKey],
  );

  const value = useMemo(
    () => ({ theme, resolvedTheme, setTheme }),
    [theme, resolvedTheme, setTheme],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}
