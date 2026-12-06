import { useTranslation } from "react-i18next";
import ThemeToggle from "@/components/common/ThemeToggle";

const LINKS = [
  "footer.terms",
  "footer.privacy",
  "footer.cookies",
  "footer.report",
];

function AuthFooter() {
  const { t, i18n } = useTranslation();
  const isVi = i18n.resolvedLanguage?.startsWith("vi");

  return (
    <footer className="text-muted-foreground relative z-10 flex flex-col items-center gap-1 pb-5 text-xs">
      <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 px-4">
        <span>© {new Date().getFullYear()}</span>
        {LINKS.map((key) => (
          <span key={key} className="hover:text-foreground cursor-pointer">
            {t(key)}
          </span>
        ))}
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => i18n.changeLanguage(isVi ? "en" : "vi")}
          className="hover:text-foreground"
        >
          {isVi ? "English" : "Tiếng Việt"}
        </button>
        <ThemeToggle />
      </div>
    </footer>
  );
}

export default AuthFooter;
