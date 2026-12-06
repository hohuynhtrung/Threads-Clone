import { useContext } from "react";
import { ThemeContext } from "@/providers/ThemeProvider/ThemeContext";

export default function useTheme() {
  return useContext(ThemeContext);
}
