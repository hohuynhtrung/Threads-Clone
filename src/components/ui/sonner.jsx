import { Toaster as Sonner } from "sonner";
import useTheme from "@/hooks/useTheme";

const Toaster = ({ ...props }) => {
  const { resolvedTheme } = useTheme();

  return <Sonner theme={resolvedTheme} className="toaster group" {...props} />;
};

export { Toaster };
